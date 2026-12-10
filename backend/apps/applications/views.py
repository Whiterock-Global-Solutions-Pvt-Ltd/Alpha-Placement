from django.db import transaction
from django.db.models import Q
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from apps.core.permissions import IsAdminRole, IsEmployee
from apps.jobs.models import Job

from .models import Application
from .serializers import AdminApplicationSerializer, MyApplicationSerializer


def applications_queryset():
    return Application.objects.select_related("job", "employee").order_by("-created_at", "-id")


class MyApplicationViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    """Employee: my applications, apply for a job, withdraw."""

    serializer_class = MyApplicationSerializer
    permission_classes = [IsEmployee]
    filter_backends = []

    def get_queryset(self):
        qs = applications_queryset().filter(employee=self.request.user)
        if job := self.request.query_params.get("job"):
            qs = qs.filter(job_id=job)
        return qs

    @transaction.atomic
    def create(self, request):
        """{"job_id": 1, "cover_note": "..."}. Applying again is allowed only after withdrawing."""
        job = Job.objects.filter(pk=request.data.get("job_id"), status=Job.Status.PUBLISHED).first()
        if not job:
            return Response({"detail": "This job is no longer open."}, status=status.HTTP_400_BAD_REQUEST)
        note = str(request.data.get("cover_note", "")).strip()[:2000]

        existing = Application.objects.select_for_update().filter(job=job, employee=request.user).first()
        if existing and existing.status != Application.Status.WITHDRAWN:
            return Response({"detail": "You have already applied for this job."}, status=status.HTTP_400_BAD_REQUEST)
        if existing:
            existing.status = Application.Status.SUBMITTED
            existing.cover_note = note
            existing.save(update_fields=["status", "cover_note", "updated_at"])
            application = existing
        else:
            application = Application.objects.create(job=job, employee=request.user, cover_note=note)
        return Response(self.get_serializer(application).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"])
    def withdraw(self, request, pk=None):
        """Only possible while our team has not yet shortlisted the application."""
        application = self.get_object()
        if application.status in (Application.Status.SUBMITTED, Application.Status.REVIEWING):
            application.status = Application.Status.WITHDRAWN
            application.save(update_fields=["status", "updated_at"])
        return Response(self.get_serializer(application).data)


class AdminApplicationViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, mixins.UpdateModelMixin, viewsets.GenericViewSet):
    """Admin: ?q= ?status= ?employee= ?job=. PATCH {"status", "admin_note"}."""

    serializer_class = AdminApplicationSerializer
    permission_classes = [IsAdminRole]
    filter_backends = []

    def get_queryset(self):
        qs = applications_queryset()
        p = self.request.query_params
        if q := p.get("q", "").strip():
            qs = qs.filter(Q(employee__name__icontains=q) | Q(employee__email__icontains=q) | Q(job__title__icontains=q))
        if s := p.get("status"):
            qs = qs.filter(status=s)
        if employee := p.get("employee"):
            qs = qs.filter(employee_id=employee)
        if job := p.get("job"):
            qs = qs.filter(job_id=job)
        return qs
