from django.db.models import Count, Q
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response

from apps.accounts.models import User
from apps.applications.models import Application
from apps.core.permissions import IsAdminRole
from apps.employers.models import EmployerProfile
from apps.enquiries.models import Enquiry
from apps.jobs.models import Job
from apps.messaging.models import Message


@api_view(["GET"])
@permission_classes([IsAdminRole])
def admin_stats(request):
    """Counts for the admin dashboard and the badges in the admin menu.
    One grouped query per table, so it stays fast as data grows."""
    users = User.objects.aggregate(
        employees=Count("id", filter=Q(role=User.Role.EMPLOYEE)),
        employers=Count("id", filter=Q(role=User.Role.EMPLOYER)),
    )
    jobs = Job.objects.aggregate(
        publishedJobs=Count("id", filter=Q(status=Job.Status.PUBLISHED)),
        pendingJobs=Count("id", filter=Q(status=Job.Status.PENDING)),
    )
    apps = Application.objects.aggregate(
        applications=Count("id"),
        newApplications=Count("id", filter=Q(status=Application.Status.SUBMITTED)),
    )
    return Response({
        **users,
        "unverifiedEmployers": EmployerProfile.objects.filter(verified=False).count(),
        **jobs,
        **apps,
        "newEnquiries": Enquiry.objects.filter(status=Enquiry.Status.NEW).count(),
        "unreadMessages": Message.objects.filter(from_admin=False, read_at__isnull=True).count(),
    })
