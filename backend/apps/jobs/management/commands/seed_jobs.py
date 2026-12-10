"""Load the starter jobs (exported from frontend/data/seed-jobs.ts) if the jobs table is empty.

    python manage.py seed_jobs
"""
import json
from pathlib import Path

from django.core.management.base import BaseCommand
from django.db import transaction

from apps.jobs.models import Job

FIXTURE = Path(__file__).resolve().parents[2] / "fixtures" / "seed_jobs.json"


class Command(BaseCommand):
    help = "Insert the example jobs when the database has no jobs yet."

    @transaction.atomic
    def handle(self, *args, **options):
        if Job.objects.exists():
            self.stdout.write("Jobs already exist: nothing to do.")
            return
        rows = json.loads(FIXTURE.read_text(encoding="utf-8"))
        for row in rows:
            Job.objects.create(**row, status=Job.Status.PUBLISHED)
        self.stdout.write(self.style.SUCCESS(f"Added {len(rows)} starter jobs."))
