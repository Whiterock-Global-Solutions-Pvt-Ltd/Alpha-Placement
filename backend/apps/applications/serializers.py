from rest_framework import serializers

from .models import Application


class ApplicationSerializer(serializers.ModelSerializer):
    """One application, flat, as the pages use it."""

    job_id = serializers.IntegerField(read_only=True)
    employee_id = serializers.IntegerField(read_only=True)
    job_title = serializers.CharField(source="job.title", read_only=True)
    job_country = serializers.CharField(source="job.country", read_only=True)
    job_location = serializers.CharField(source="job.location", read_only=True)
    employee_name = serializers.CharField(source="employee.name", read_only=True)
    employee_email = serializers.EmailField(source="employee.email", read_only=True)

    class Meta:
        model = Application
        fields = [
            "id", "job_id", "employee_id", "status", "cover_note", "admin_note", "created_at", "updated_at",
            "job_title", "job_country", "job_location", "employee_name", "employee_email",
        ]
        read_only_fields = ["id", "status", "cover_note", "admin_note", "created_at", "updated_at"]


class MyApplicationSerializer(ApplicationSerializer):
    """What an employee sees: never the internal admin note."""

    class Meta(ApplicationSerializer.Meta):
        fields = [f for f in ApplicationSerializer.Meta.fields if f != "admin_note"]
        read_only_fields = [f for f in ApplicationSerializer.Meta.read_only_fields if f != "admin_note"]


class AdminApplicationSerializer(ApplicationSerializer):
    """Admins change the status and the internal note."""

    class Meta(ApplicationSerializer.Meta):
        read_only_fields = ["id", "cover_note", "created_at", "updated_at"]
        extra_kwargs = {"admin_note": {"max_length": 2000}}
