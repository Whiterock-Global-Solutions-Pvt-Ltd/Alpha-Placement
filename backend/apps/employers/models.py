from django.conf import settings
from django.db import models

from apps.core.choices import COMPANY_SIZE_CHOICES, INDUSTRY_CHOICES
from apps.core.storage import public_storage
from apps.core.uploads import employer_logo_path


class EmployerProfile(models.Model):
    """Company details (matches the frontend `employers` table)."""

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, primary_key=True, related_name="employer_profile",
    )
    company = models.CharField(max_length=160)
    country = models.CharField(max_length=80, blank=True, db_index=True)
    industry = models.CharField(max_length=60, choices=INDUSTRY_CHOICES, blank=True, db_index=True)
    website = models.URLField(max_length=200, blank=True)
    company_size = models.CharField(max_length=20, choices=COMPANY_SIZE_CHOICES, blank=True)
    about = models.TextField(max_length=3000, blank=True)
    logo = models.ImageField(upload_to=employer_logo_path, storage=public_storage, blank=True)
    verified = models.BooleanField(default=False, db_index=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["company"]

    def __str__(self):
        return self.company
