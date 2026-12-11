"""Every REST API route, under /api/v1/. Grouped like the Next.js app:
public, auth, employee portal, employer portal, messages, admin panel."""
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from apps.accounts import views as accounts
from apps.applications.views import AdminApplicationViewSet, MyApplicationViewSet
from apps.core.views import health
from apps.dashboard.views import admin_stats
from apps.employees.views import AdminEmployeeViewSet, MyCvView, MyEmployeeProfileView
from apps.employers.views import AdminEmployerViewSet, MyEmployerProfileView
from apps.enquiries.views import AdminEnquiryViewSet, CreateEnquiryView
from apps.jobs.views import AdminJobViewSet, EmployerVacancyViewSet, JobViewSet, published_counts
from apps.messaging.views import AdminConversationViewSet, MyConversationViewSet

# Logged-in employees and employers
portal = DefaultRouter()
portal.include_root_view = False
portal.register("jobs", JobViewSet, basename="job")
portal.register("employee/applications", MyApplicationViewSet, basename="my-application")
portal.register("employer/vacancies", EmployerVacancyViewSet, basename="my-vacancy")
portal.register("messages", MyConversationViewSet, basename="my-conversation")

# Admin panel
admin = DefaultRouter()
admin.include_root_view = False
admin.register("jobs", AdminJobViewSet, basename="admin-job")
admin.register("employees", AdminEmployeeViewSet, basename="admin-employee")
admin.register("employers", AdminEmployerViewSet, basename="admin-employer")
admin.register("users", accounts.AdminUserViewSet, basename="admin-user")
admin.register("applications", AdminApplicationViewSet, basename="admin-application")
admin.register("enquiries", AdminEnquiryViewSet, basename="admin-enquiry")
admin.register("conversations", AdminConversationViewSet, basename="admin-conversation")

urlpatterns = [
    # Public
    path("health/", health, name="health"),
    path("enquiries/", CreateEnquiryView.as_view(), name="enquiry-create"),
    path("jobs/counts/", published_counts, name="job-counts"),
    # Auth
    path("auth/register/employee/", accounts.RegisterEmployeeView.as_view(), name="register-employee"),
    path("auth/register/employer/", accounts.RegisterEmployerView.as_view(), name="register-employer"),
    path("auth/login/", accounts.LoginView.as_view(), name="login"),
    path("auth/google/", accounts.GoogleLoginView.as_view(), name="login-google"),
    path("auth/admin-setup/", accounts.AdminSetupView.as_view(), name="admin-setup"),
    path("auth/logout/", accounts.LogoutView.as_view(), name="logout"),
    path("auth/me/", accounts.MeView.as_view(), name="me"),
    path("auth/password/", accounts.ChangePasswordView.as_view(), name="change-password"),
    # Portals
    path("employee/profile/", MyEmployeeProfileView.as_view(), name="employee-profile"),
    path("employee/profile/cv/", MyCvView.as_view(), name="employee-cv"),
    path("employer/profile/", MyEmployerProfileView.as_view(), name="employer-profile"),
    path("", include(portal.urls)),
    # Admin panel
    path("admin/stats/", admin_stats, name="admin-stats"),
    path("admin/", include(admin.urls)),
]
