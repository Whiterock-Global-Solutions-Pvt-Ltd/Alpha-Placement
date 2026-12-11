"""Shared choice lists. Kept identical to the Next.js frontend:
frontend/data/industries.ts and frontend/lib/constants.ts. Change both together."""
from django.db import models

INDUSTRIES = [
    "Engineering & Skilled Trades",
    "Construction",
    "Hospitality",
    "Healthcare",
    "Automotive & Manufacturing",
    "Logistics & Transport",
    "IT & Technology",
]

INDUSTRY_CHOICES = [(name, name) for name in INDUSTRIES]

DESTINATIONS = ["Germany", "Ireland", "Netherlands"]

CONTRACT_CHOICES = [(c, c) for c in ["Permanent", "Fixed term", "Seasonal"]]
SALARY_PERIODS = ["per year", "per month", "per week", "per hour"]
SALARY_PERIOD_CHOICES = [(p, p) for p in SALARY_PERIODS]
COMPANY_SIZE_CHOICES = [(s, s) for s in ["1–10", "11–50", "51–250", "251–1,000", "1,000+"]]


class Role(models.TextChoices):
    EMPLOYEE = "employee", "Employee"
    EMPLOYER = "employer", "Employer"
    ADMIN = "admin", "Admin"
