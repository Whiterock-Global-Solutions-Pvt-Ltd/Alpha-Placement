from django.conf import settings
from django.contrib import admin
from django.urls import include, path, re_path
from django.views.static import serve

admin.site.site_header = "Alpha Placement Admin"
admin.site.site_title = "Alpha Placement Admin"
admin.site.index_title = "Dashboard"

urlpatterns = [
    path(settings.ADMIN_URL, admin.site.urls),
    path("api/v1/", include("config.api_urls")),
]

# Serve local uploads only in development (S3 serves them otherwise). Only public files: CVs and
# passports (employees/...) are private and are sent by the API after a permission check.
if settings.DEBUG and not settings.USE_S3:
    urlpatterns += [
        re_path(rf"^{settings.MEDIA_URL.lstrip('/')}(?!employees/)(?P<path>.+)$", serve, {"document_root": settings.MEDIA_ROOT}),
    ]
