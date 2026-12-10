from django.contrib import admin

from .models import EmployerProfile


@admin.register(EmployerProfile)
class EmployerProfileAdmin(admin.ModelAdmin):
    list_display = ["company", "user", "country", "industry", "company_size", "verified"]
    list_filter = ["verified", "country", "industry", "company_size"]
    search_fields = ["company", "user__email", "user__name"]
    list_select_related = ["user"]
    raw_id_fields = ["user"]
    actions = ["mark_verified"]

    @admin.action(description="Mark selected employers as verified")
    def mark_verified(self, request, queryset):
        queryset.update(verified=True)
