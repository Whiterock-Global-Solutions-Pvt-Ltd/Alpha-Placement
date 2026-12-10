from django.core.validators import URLValidator
from rest_framework import serializers

from apps.core.choices import COMPANY_SIZE_CHOICES, INDUSTRY_CHOICES
from apps.core.serializers import AccountFieldsMixin
from apps.core.validators import messages, validate_file_size

from .models import EmployerProfile


class EmployerSerializer(AccountFieldsMixin, serializers.ModelSerializer):
    """One employer: used for sign-up, the employer's own profile and the admin pages.
    `name` is the contact person."""

    name = serializers.CharField(source="user.name", min_length=2, max_length=120, error_messages=messages("Please enter a contact person."))
    phone = serializers.CharField(source="user.phone", min_length=6, max_length=40, error_messages=messages("Please enter a phone number."))
    company = serializers.CharField(min_length=2, max_length=160, error_messages=messages("Please enter the company name."))
    country = serializers.CharField(max_length=80, error_messages=messages("Please enter the country you are hiring in."))
    industry = serializers.ChoiceField(choices=INDUSTRY_CHOICES, allow_blank=True, required=False)
    company_size = serializers.ChoiceField(choices=COMPANY_SIZE_CHOICES, allow_blank=True, required=False)
    # Plain text first, so "acme.de" is accepted and saved as "https://acme.de".
    website = serializers.CharField(max_length=200, required=False, allow_blank=True)
    logo = serializers.ImageField(required=False, allow_null=True, validators=[validate_file_size])
    vacancies = serializers.SerializerMethodField()

    class Meta:
        model = EmployerProfile
        fields = [
            *AccountFieldsMixin.ACCOUNT_FIELDS,
            "company", "country", "industry", "website", "company_size", "about", "logo", "verified", "vacancies",
        ]
        read_only_fields = ["verified"]

    def get_vacancies(self, obj):
        count = getattr(obj, "vacancies_count", None)
        return count if count is not None else obj.user.vacancies.count()

    def validate_website(self, value):
        if value and not value.lower().startswith(("http://", "https://")):
            value = f"https://{value}"
        if value:
            try:
                URLValidator()(value)
            except Exception:
                raise serializers.ValidationError("Please enter a valid website address.")
        return value

    def update(self, instance, validated_data):
        self.save_account(instance, validated_data)
        return super().update(instance, validated_data)
