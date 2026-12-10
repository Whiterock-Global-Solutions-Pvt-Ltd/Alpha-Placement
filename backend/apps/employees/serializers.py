from rest_framework import serializers

from apps.core.choices import INDUSTRY_CHOICES
from apps.core.serializers import AccountFieldsMixin
from apps.core.validators import messages

from .models import EmployeeProfile


class EmployeeSerializer(AccountFieldsMixin, serializers.ModelSerializer):
    """One employee: used for sign-up, the employee's own profile and the admin pages."""

    name = serializers.CharField(source="user.name", min_length=2, max_length=120, error_messages=messages("Please enter your full name."))
    phone = serializers.CharField(source="user.phone", min_length=6, max_length=40, error_messages=messages("Please enter a phone or WhatsApp number."))
    occupation = serializers.CharField(max_length=120, error_messages=messages("Please enter your occupation."))
    industry = serializers.ChoiceField(choices=INDUSTRY_CHOICES, allow_blank=True, required=False)
    experience_years = serializers.IntegerField(min_value=0, max_value=60, required=False)
    applications = serializers.SerializerMethodField()

    class Meta:
        model = EmployeeProfile
        fields = [
            *AccountFieldsMixin.ACCOUNT_FIELDS,
            "current_country", "occupation", "industry", "experience_years", "qualification",
            "languages", "preferred_country", "about", "cv", "passport", "applications",
        ]
        extra_kwargs = {
            "cv": {"required": False},
            "passport": {"required": False},
        }

    def get_applications(self, obj):
        count = getattr(obj, "applications_count", None)
        return count if count is not None else obj.user.applications.count()

    def update(self, instance, validated_data):
        self.save_account(instance, validated_data)
        return super().update(instance, validated_data)
