from django.contrib import admin

from .models import Enquiry


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ["name", "audience", "company", "email", "country", "topic", "status", "created_at"]
    list_filter = ["status", "audience", "country"]
    list_editable = ["status"]
    search_fields = ["name", "company", "email", "message"]
    date_hierarchy = "created_at"
