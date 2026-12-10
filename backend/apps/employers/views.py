from django.db.models import Count, Q
from rest_framework import generics, mixins, viewsets
from rest_framework.decorators import action
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response

from apps.core.permissions import IsAdminRole, IsEmployer

from .models import EmployerProfile
from .serializers import EmployerSerializer


def _employers():
    return EmployerProfile.objects.select_related("user").annotate(vacancies_count=Count("user__vacancies"))


class MyEmployerProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = EmployerSerializer
    permission_classes = [IsEmployer]
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def get_object(self):
        return _employers().get(user=self.request.user)


class AdminEmployerViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, mixins.UpdateModelMixin, viewsets.GenericViewSet):
    """Admin: list, search, view, edit and verify employers. ?q= ?industry= ?status=unverified|active|suspended"""

    serializer_class = EmployerSerializer
    permission_classes = [IsAdminRole]
    parser_classes = [JSONParser, MultiPartParser, FormParser]
    filter_backends = []

    def get_queryset(self):
        qs = _employers().order_by("-user__date_joined", "-user_id")
        p = self.request.query_params
        if q := p.get("q", "").strip():
            qs = qs.filter(Q(company__icontains=q) | Q(user__name__icontains=q) | Q(user__email__icontains=q))
        if industry := p.get("industry"):
            qs = qs.filter(industry=industry)
        status = p.get("status")
        if status == "unverified":
            qs = qs.filter(verified=False)
        elif status in ("active", "suspended"):
            qs = qs.filter(user__is_active=status == "active")
        return qs

    @action(detail=True, methods=["post"])
    def verify(self, request, pk=None):
        """{"verified": true|false}"""
        profile = self.get_object()
        profile.verified = bool(request.data.get("verified", True))
        profile.save(update_fields=["verified"])
        return Response(self.get_serializer(profile).data)
