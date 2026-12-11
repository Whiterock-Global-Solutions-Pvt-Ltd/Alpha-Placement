import re
from pathlib import Path

from django.db import transaction
from django.db.models import Count, Q
from django.http import FileResponse, Http404
from django.utils import timezone
from rest_framework import generics, mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser

from apps.core.permissions import IsAdminRole, IsEmployee

from .models import EmployeeProfile
from .serializers import CvUploadSerializer, EmployeeSerializer


class MyEmployeeProfileView(generics.RetrieveUpdateAPIView):
    """GET/PATCH the logged-in employee's profile. The CV has its own endpoint (MyCvView)."""

    serializer_class = EmployeeSerializer
    permission_classes = [IsEmployee]
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def get_object(self):
        return (
            EmployeeProfile.objects.select_related("user")
            .annotate(applications_count=Count("user__applications"))
            .get(user=self.request.user)
        )


CV_TYPES = {
    ".pdf": "application/pdf",
    ".doc": "application/msword",
    ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
}


def cv_file_response(profile):
    """Send an employee's CV: PDFs open in the browser, Word files download. Never cached."""
    if not profile.cv:
        raise Http404("No CV uploaded.")
    try:
        handle = profile.cv.open("rb")
    except FileNotFoundError:
        raise Http404("The CV file is missing.")
    ext = Path(profile.cv.name).suffix.lower()
    response = FileResponse(
        handle, as_attachment=ext != ".pdf", filename=profile.cv_name or f"cv{ext}",
        content_type=CV_TYPES.get(ext, "application/octet-stream"),
    )
    response["Cache-Control"] = "private, no-store"
    response["X-Content-Type-Options"] = "nosniff"
    return response


def clean_file_name(name):
    """The uploaded file's own name, made safe to show and to send back in a download."""
    name = re.sub(r"[\x00-\x1f\x7f\\\\/\"]", "", Path(name).name).strip()
    return name[-200:] or "CV"


class MyCvView(APIView):
    """The logged-in employee's CV. GET: the file. POST (multipart, field "file"): upload or
    replace it (PDF/DOC/DOCX, max 5 MB). DELETE: remove it. Returns the profile after a change."""

    permission_classes = [IsEmployee]
    parser_classes = [MultiPartParser, FormParser]

    def profile(self):
        return EmployeeProfile.objects.select_related("user").get(user=self.request.user)

    def get(self, request):
        return cv_file_response(self.profile())

    def post(self, request):
        upload = CvUploadSerializer(data=request.data)
        upload.is_valid(raise_exception=True)
        file = upload.validated_data["file"]
        with transaction.atomic():
            profile = EmployeeProfile.objects.select_for_update().get(user=request.user)
            old = profile.cv.name if profile.cv else None
            profile.cv_name = clean_file_name(file.name)
            profile.cv_size = file.size
            profile.cv_uploaded_at = timezone.now()
            profile.cv.save(file.name, file, save=False)
            profile.save(update_fields=["cv", "cv_name", "cv_size", "cv_uploaded_at", "updated_at"])
        if old:
            profile.cv.storage.delete(old)
        return Response(self.serialized())

    def delete(self, request):
        profile = self.profile()
        if profile.cv:
            profile.cv.delete(save=False)
            profile.cv_name, profile.cv_size, profile.cv_uploaded_at = "", 0, None
            profile.save(update_fields=["cv", "cv_name", "cv_size", "cv_uploaded_at", "updated_at"])
        return Response(self.serialized(), status=status.HTTP_200_OK)

    def serialized(self):
        p = EmployeeProfile.objects.select_related("user").annotate(applications_count=Count("user__applications")).get(user=self.request.user)
        return EmployeeSerializer(p, context={"request": self.request}).data


class AdminEmployeeViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, mixins.UpdateModelMixin, viewsets.GenericViewSet):
    """Admin: list, search, view and edit employees. ?q= ?industry= ?status=active|suspended"""

    serializer_class = EmployeeSerializer
    permission_classes = [IsAdminRole]
    parser_classes = [JSONParser, MultiPartParser, FormParser]
    filter_backends = []  # filtering is done in get_queryset

    def get_queryset(self):
        qs = (
            EmployeeProfile.objects.select_related("user")
            .annotate(applications_count=Count("user__applications"))
            .order_by("-user__date_joined", "-user_id")
        )
        p = self.request.query_params
        if q := p.get("q", "").strip():
            qs = qs.filter(
                Q(user__name__icontains=q) | Q(user__email__icontains=q)
                | Q(user__phone__icontains=q) | Q(occupation__icontains=q)
            )
        if industry := p.get("industry"):
            qs = qs.filter(industry=industry)
        if p.get("status") in ("active", "suspended"):
            qs = qs.filter(user__is_active=p["status"] == "active")
        return qs

    @action(detail=True, methods=["get"])
    def cv(self, request, pk=None):
        """Admin: the employee's CV file."""
        return cv_file_response(self.get_object())
