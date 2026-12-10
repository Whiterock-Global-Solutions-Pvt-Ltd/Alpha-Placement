from django.conf import settings
from django.db import models

from apps.core.choices import INDUSTRY_CHOICES
from apps.core.uploads import employee_cv_path, employee_passport_path
from apps.core.validators import document_extension_validator, image_or_pdf_validator, validate_file_size


class EmployeeProfile(models.Model):
    """Job seeker details (matches the frontend `employees` table).
    CV and passport are stored in the PRIVATE S3 storage."""

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, primary_key=True, related_name="employee_profile",
    )
    current_country = models.CharField(max_length=80, blank=True)
    occupation = models.CharField(max_length=120, blank=True)
    industry = models.CharField(max_length=60, choices=INDUSTRY_CHOICES, blank=True, db_index=True)
    experience_years = models.PositiveSmallIntegerField(default=0)
    qualification = models.CharField(max_length=200, blank=True)
    languages = models.CharField(max_length=200, blank=True)
    preferred_country = models.CharField(max_length=80, blank=True, db_index=True)
    about = models.TextField(max_length=3000, blank=True)
    cv = models.FileField(
        upload_to=employee_cv_path, blank=True, validators=[document_extension_validator, validate_file_size],
    )
    passport = models.FileField(
        upload_to=employee_passport_path, blank=True, validators=[image_or_pdf_validator, validate_file_size],
    )
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return str(self.user)
