from django.db.models import Count, Q
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from apps.core.permissions import IsAdminRole, IsEmployer

from .models import Job
from .serializers import EmployerJobSerializer, JobImageSerializer, JobSerializer


def jobs_queryset():
    """Jobs with their company and number of (non-withdrawn) applicants, newest first."""
    return (
        Job.objects.select_related("employer__employer_profile")
        .annotate(applicants_count=Count("applications", filter=~Q(applications__status="withdrawn")))
        .order_by("-created_at", "-id")
    )


def filter_jobs(qs, params):
    if q := params.get("q", "").strip():
        qs = qs.filter(
            Q(title__icontains=q) | Q(location__icontains=q) | Q(employer__employer_profile__company__icontains=q)
        )
    for field in ("industry", "country", "status"):
        if value := params.get(field):
            qs = qs.filter(**{field: value})
    if employer := params.get("employer"):
        qs = qs.filter(employer_id=employer)
    return qs


@api_view(["GET"])
@permission_classes([AllowAny])
def published_counts(request):
    """Public: number of published jobs per industry, e.g. {"Healthcare": 3}."""
    rows = Job.objects.filter(status=Job.Status.PUBLISHED).values("industry").annotate(n=Count("id"))
    return Response({r["industry"]: r["n"] for r in rows})


class JobViewSet(viewsets.ReadOnlyModelViewSet):
    """Employees: published jobs. ?q= ?industry= ?country=
    A single job is also visible after it closes if this user applied for it."""

    serializer_class = JobSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = []

    def get_queryset(self):
        qs = jobs_queryset()
        if self.action == "retrieve":
            return qs.filter(Q(status=Job.Status.PUBLISHED) | Q(applications__employee=self.request.user)).distinct()
        return filter_jobs(qs.filter(status=Job.Status.PUBLISHED), self.request.query_params)


class EmployerVacancyViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, mixins.CreateModelMixin, viewsets.GenericViewSet):
    """An employer's own vacancies. New ones wait as "pending" until an admin publishes them."""

    serializer_class = EmployerJobSerializer
    permission_classes = [IsEmployer]
    filter_backends = []

    def get_queryset(self):
        return jobs_queryset().filter(employer=self.request.user)

    def perform_create(self, serializer):
        serializer.save(employer=self.request.user, created_by=self.request.user, status=Job.Status.PENDING)

    @action(detail=True, methods=["post"])
    def close(self, request, pk=None):
        job = self.get_object()
        if job.status in (Job.Status.PUBLISHED, Job.Status.PENDING):
            job.status = Job.Status.CLOSED
            job.save(update_fields=["status", "updated_at"])
        return Response(self.get_serializer(job).data)


class AdminJobViewSet(viewsets.ModelViewSet):
    """Admin: list, add, edit, publish, close, reject and delete any job.
    ?q= ?status= ?industry= ?country= ?employer="""

    serializer_class = JobSerializer
    permission_classes = [IsAdminRole]
    filter_backends = []

    def get_queryset(self):
        return filter_jobs(jobs_queryset(), self.request.query_params)

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

    def perform_destroy(self, instance):
        instance.image.delete(save=False)
        instance.delete()

    @action(detail=True, methods=["post", "delete"])
    def image(self, request, pk=None):
        """POST (multipart, field "image"): add or replace the job photo/flyer. DELETE: remove it."""
        job = self.get_object()
        if request.method == "DELETE":
            job.image.delete(save=False)
            job.image = ""
            job.save(update_fields=["image", "updated_at"])
        else:
            upload = JobImageSerializer(data=request.data)
            upload.is_valid(raise_exception=True)
            job.image.delete(save=False)  # the old file is not kept
            job.image = upload.validated_data["image"]
            job.save(update_fields=["image", "updated_at"])
        job = self.get_queryset().get(pk=job.pk)  # with applicant counts again
        return Response(self.get_serializer(job).data, status=status.HTTP_200_OK)
