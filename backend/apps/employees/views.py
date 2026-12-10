from django.db.models import Count, Q
from rest_framework import generics, mixins, viewsets
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser

from apps.core.permissions import IsAdminRole, IsEmployee

from .models import EmployeeProfile
from .serializers import EmployeeSerializer


class MyEmployeeProfileView(generics.RetrieveUpdateAPIView):
    """GET/PATCH the logged-in employee's profile. Send CV/passport as multipart/form-data."""

    serializer_class = EmployeeSerializer
    permission_classes = [IsEmployee]
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def get_object(self):
        return (
            EmployeeProfile.objects.select_related("user")
            .annotate(applications_count=Count("user__applications"))
            .get(user=self.request.user)
        )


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
