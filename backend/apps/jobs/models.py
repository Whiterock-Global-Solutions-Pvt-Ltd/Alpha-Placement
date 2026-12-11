from django.conf import settings
from django.db import models
from django.utils import timezone

from apps.core.choices import CONTRACT_CHOICES, INDUSTRY_CHOICES, SALARY_PERIOD_CHOICES
from apps.core.models import TimeStampedModel
from apps.core.storage import public_storage
from apps.core.uploads import job_image_path


class Job(TimeStampedModel):
    """A vacancy (matches the frontend `jobs` table).

    Admin-created jobs can be published straight away. Jobs posted by employers
    start as "pending" (Awaiting review) until an admin publishes them.
    """

    class Status(models.TextChoices):
        PENDING = "pending", "Awaiting review"
        PUBLISHED = "published", "Published"
        CLOSED = "closed", "Closed"
        REJECTED = "rejected", "Not approved"

    title = models.CharField(max_length=160)
    country = models.CharField(max_length=80)
    location = models.CharField(max_length=160, blank=True)
    industry = models.CharField(max_length=60, choices=INDUSTRY_CHOICES)
    route = models.CharField(max_length=120, blank=True, help_text="Visa route, e.g. Skilled Worker Visa, EU Blue Card")
    contract = models.CharField(max_length=20, choices=CONTRACT_CHOICES, blank=True)
    # ISO 4217 code chosen in the job form, e.g. EUR. Blank on jobs saved before it existed (their salary text has the symbol).
    salary_currency = models.CharField(max_length=3, blank=True)
    salary = models.CharField(max_length=120, blank=True, help_text="Amount text, e.g. 42,000 – 58,000")
    # Blank on jobs saved before it existed (their salary text says the period).
    salary_period = models.CharField(max_length=12, choices=SALARY_PERIOD_CHOICES, blank=True)
    description = models.TextField(max_length=5000)
    requirements = models.TextField(max_length=3000, blank=True, help_text="One requirement per line")
    headcount = models.PositiveIntegerField(default=1)
    # Minimum years of work experience. Null: not stated (not shown); 0: no experience needed.
    min_experience = models.PositiveSmallIntegerField(null=True, blank=True)
    # Optional photo or flyer, shown on the job card and in full on the job page.
    # Local disk (backend/media/jobs/) in development; the S3 public/ prefix when USE_S3=True.
    image = models.ImageField(upload_to=job_image_path, storage=public_storage, blank=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    published_at = models.DateTimeField(null=True, blank=True)

    employer = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True,
        related_name="vacancies", limit_choices_to={"role": "employer"},
    )
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="jobs_created",
    )

    class Meta:
        ordering = ["-created_at", "-id"]
        indexes = [
            # Fast filtering as the number of jobs grows.
            models.Index(fields=["status", "industry"], name="job_status_industry_idx"),
            models.Index(fields=["status", "country"], name="job_status_country_idx"),
            models.Index(fields=["status", "-published_at"], name="job_status_published_idx"),
        ]

    def __str__(self):
        return f"{self.title} – {self.location or self.country}"

    def save(self, *args, **kwargs):
        if self.status == self.Status.PUBLISHED and not self.published_at:
            self.published_at = timezone.now()
        super().save(*args, **kwargs)

    @property
    def requirements_list(self):
        return [line.strip() for line in self.requirements.splitlines() if line.strip()]
