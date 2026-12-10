from django.contrib import admin

from .models import Application


@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = ["employee", "job", "status", "created_at", "updated_at"]
    list_filter = ["status", "job__industry", "job__country"]
    list_editable = ["status"]
    search_fields = ["employee__name", "employee__email", "job__title"]
    list_select_related = ["employee", "job"]
    raw_id_fields = ["employee", "job"]
    date_hierarchy = "created_at"
