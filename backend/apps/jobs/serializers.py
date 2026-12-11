from rest_framework import serializers

from apps.accounts.models import User
from apps.core.choices import CONTRACT_CHOICES, INDUSTRY_CHOICES, SALARY_PERIOD_CHOICES, Role
from apps.core.validators import image_extension_validator, messages, validate_file_size

from .models import Job


class JobSerializer(serializers.ModelSerializer):
    """One job, flat, as every page uses it:
    {id, title, ..., status, employer_id, company, applicants, created_at, updated_at}."""

    title = serializers.CharField(min_length=2, max_length=160, error_messages=messages("Please enter a job title."))
    country = serializers.CharField(max_length=80, error_messages=messages("Please enter the country."))
    description = serializers.CharField(min_length=20, max_length=5000, error_messages=messages("Please add a description of at least 20 characters."))
    industry = serializers.ChoiceField(choices=INDUSTRY_CHOICES)
    contract = serializers.ChoiceField(choices=CONTRACT_CHOICES, allow_blank=True, required=False)
    headcount = serializers.IntegerField(min_value=1, max_value=1000, required=False)
    min_experience = serializers.IntegerField(min_value=0, max_value=40, allow_null=True, required=False)
    salary_currency = serializers.RegexField(r"^[A-Z]{3}$", allow_blank=True, required=False, error_messages={"invalid": "Please choose a currency."})
    salary_period = serializers.ChoiceField(choices=SALARY_PERIOD_CHOICES, allow_blank=True, required=False)
    employer_id = serializers.PrimaryKeyRelatedField(
        source="employer", queryset=User.objects.filter(role=Role.EMPLOYER), allow_null=True, required=False,
    )
    company = serializers.CharField(source="employer.employer_profile.company", read_only=True, default=None)
    applicants = serializers.SerializerMethodField()
    # Full URL of the photo or flyer, or null. Uploaded separately (POST /admin/jobs/{id}/image/).
    image = serializers.ImageField(read_only=True)

    class Meta:
        model = Job
        fields = [
            "id", "title", "country", "location", "industry", "route", "contract", "salary_currency", "salary", "salary_period",
            "description", "requirements", "headcount", "min_experience", "image", "status", "employer_id", "company",
            "applicants", "published_at", "created_at", "updated_at",
        ]
        read_only_fields = ["id", "published_at", "created_at", "updated_at"]

    def get_applicants(self, obj):
        count = getattr(obj, "applicants_count", None)
        return count if count is not None else obj.applications.exclude(status="withdrawn").count()


class JobImageSerializer(serializers.Serializer):
    image = serializers.ImageField(
        validators=[image_extension_validator, validate_file_size],
        error_messages={"required": "Please choose an image.", "invalid_image": "This file is not a valid image."},
    )


class EmployerJobSerializer(JobSerializer):
    """An employer's own vacancy: status and employer are set by the server."""

    class Meta(JobSerializer.Meta):
        read_only_fields = [*JobSerializer.Meta.read_only_fields, "status", "employer_id"]
