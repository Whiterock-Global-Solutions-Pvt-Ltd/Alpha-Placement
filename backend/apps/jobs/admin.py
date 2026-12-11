from django.contrib import admin
from django.utils import timezone

from .models import Job


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ["title", "country", "location", "industry", "status", "headcount", "employer", "created_at"]
    list_filter = ["status", "industry", "country", "contract"]
    list_editable = ["status"]
    search_fields = ["title", "location", "description"]
    list_select_related = ["employer", "created_by"]
    readonly_fields = ["published_at", "created_by", "created_at", "updated_at"]
    raw_id_fields = ["employer"]
    date_hierarchy = "created_at"
    list_per_page = 50
    actions = ["publish", "close", "reject"]
    fieldsets = (
        ("Job", {"fields": ("title", "industry", "description", "requirements", "headcount")}),
        ("Location & visa", {"fields": ("country", "location", "route", "contract", "salary_currency", "salary", "salary_period")}),
        ("Publishing", {"fields": ("status", "published_at", "employer")}),
        ("Audit", {"fields": ("created_by", "created_at", "updated_at")}),
    )

    def save_model(self, request, obj, form, change):
        if not obj.created_by_id:
            obj.created_by = request.user
        super().save_model(request, obj, form, change)

    @admin.action(description="Publish selected jobs")
    def publish(self, request, queryset):
        queryset.filter(published_at__isnull=True).update(published_at=timezone.now())
        queryset.update(status=Job.Status.PUBLISHED)

    @admin.action(description="Close selected jobs")
    def close(self, request, queryset):
        queryset.update(status=Job.Status.CLOSED)

    @admin.action(description="Reject selected jobs")
    def reject(self, request, queryset):
        queryset.update(status=Job.Status.REJECTED)
