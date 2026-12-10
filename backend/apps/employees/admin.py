from django.contrib import admin

from .models import EmployeeProfile


@admin.register(EmployeeProfile)
class EmployeeProfileAdmin(admin.ModelAdmin):
    list_display = ["user", "occupation", "industry", "current_country", "preferred_country", "experience_years"]
    list_filter = ["industry", "preferred_country", "current_country"]
    search_fields = ["user__email", "user__name", "occupation"]
    list_select_related = ["user"]
    raw_id_fields = ["user"]
