"""Shared choice lists. Kept identical to the Next.js frontend:
frontend/data/industries.ts and frontend/lib/constants.ts. Change both together."""
from django.db import models

INDUSTRIES = [
    "Construction",
    "Hospitality",
    "Healthcare",
    "Automotive & Manufacturing",
    "Logistics & Transportation",
    "IT & Technology",
]
# Renamed in 2026-12 (old names are mapped in apps/jobs/migrations/0005_rename_industries.py).
INDUSTRY_CHOICES = [(name, name) for name in INDUSTRIES]

CONTRACT_CHOICES = [(c, c) for c in ["Permanent", "Fixed term", "Seasonal"]]
COMPANY_SIZE_CHOICES = [(s, s) for s in ["1–10", "11–50", "51–250", "251–1,000", "1,000+"]]


class Role(models.TextChoices):
    EMPLOYEE = "employee", "Employee"
    EMPLOYER = "employer", "Employer"
    ADMIN = "admin", "Admin"
