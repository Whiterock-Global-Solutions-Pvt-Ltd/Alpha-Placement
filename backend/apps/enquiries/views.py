from rest_framework import generics, mixins, viewsets
from rest_framework.permissions import AllowAny
from rest_framework.throttling import AnonRateThrottle

from apps.core.permissions import IsAdminRole

from .models import Enquiry
from .serializers import AdminEnquirySerializer, EnquirySerializer


class EnquiryThrottle(AnonRateThrottle):
    scope = "enquiry"
    rate = "20/hour"


class CreateEnquiryView(generics.CreateAPIView):
    """Public contact form."""

    serializer_class = EnquirySerializer
    permission_classes = [AllowAny]
    throttle_classes = [EnquiryThrottle]


class AdminEnquiryViewSet(mixins.ListModelMixin, mixins.UpdateModelMixin, mixins.DestroyModelMixin, viewsets.GenericViewSet):
    """Admin: ?status= ?audience=. PATCH {"status"}. DELETE."""

    serializer_class = AdminEnquirySerializer
    permission_classes = [IsAdminRole]
    filter_backends = []

    def get_queryset(self):
        qs = Enquiry.objects.all()
        p = self.request.query_params
        if s := p.get("status"):
            qs = qs.filter(status=s)
        if a := p.get("audience"):
            qs = qs.filter(audience=a)
        return qs
