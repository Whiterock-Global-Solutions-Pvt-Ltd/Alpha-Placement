from django.conf import settings
from django.db import models

from apps.core.models import TimeStampedModel


class Application(TimeStampedModel):
    """An employee applying for a job (matches the frontend `applications` table)."""

    class Status(models.TextChoices):
        SUBMITTED = "submitted", "Submitted"
        REVIEWING = "reviewing", "Under review"
        SHORTLISTED = "shortlisted", "Shortlisted"
        INTERVIEW = "interview", "Interview"
        OFFERED = "offered", "Offer made"
        PLACED = "placed", "Placed"
        REJECTED = "rejected", "Not approved"
        WITHDRAWN = "withdrawn", "Withdrawn"

    job = models.ForeignKey("jobs.Job", on_delete=models.CASCADE, related_name="applications")
    employee = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="applications")
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.SUBMITTED, db_index=True)
    cover_note = models.TextField(max_length=3000, blank=True)
    admin_note = models.TextField(max_length=3000, blank=True)

    class Meta:
        ordering = ["-created_at", "-id"]
        constraints = [models.UniqueConstraint(fields=["job", "employee"], name="one_application_per_job")]

    def __str__(self):
        return f"{self.employee} → {self.job}"
