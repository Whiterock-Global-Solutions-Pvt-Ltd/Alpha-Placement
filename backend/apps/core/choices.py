"""Shared choice lists. Kept identical to the Next.js frontend:
frontend/data/industries.ts and frontend/lib/constants.ts. Change both together."""
from django.db import models

INDUSTRIES = [
    "Healthcare",
    "Engineering & Construction",
    "Industrial & Technical",
    "IT & Software",
    "Transport & Logistics",
    "Hospitality & Agri-food",
]
INDUSTRY_CHOICES = [(name, name) for name in INDUSTRIES]

DESTINATIONS = ["Germany", "Ireland", "Netherlands"]

CONTRACT_CHOICES = [(c, c) for c in ["Permanent", "Fixed term", "Seasonal"]]
COMPANY_SIZE_CHOICES = [(s, s) for s in ["1–10", "11–50", "51–250", "251–1,000", "1,000+"]]


class Role(models.TextChoices):
    EMPLOYEE = "employee", "Employee"
    EMPLOYER = "employer", "Employer"
    ADMIN = "admin", "Admin"
