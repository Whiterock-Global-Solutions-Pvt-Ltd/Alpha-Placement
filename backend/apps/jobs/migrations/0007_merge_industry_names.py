"""Merge the two jobs migration branches (salary fields and 0005_rename_industries), and settle on one
industry name for logistics: 0005_rename_industries renamed it to "Logistics & Transportation", but the
list in apps/core/choices.py says "Logistics & Transport"."""
from django.db import migrations

# Frozen here (not imported) so this migration keeps working if apps/core/choices.py changes later.
RENAMED = {"Logistics & Transportation": "Logistics & Transport"}
MODELS = [("jobs", "Job"), ("employees", "EmployeeProfile"), ("employers", "EmployerProfile")]


def rename(apps, schema_editor, mapping):
    for app_label, model_name in MODELS:
        model = apps.get_model(app_label, model_name)
        for old, new in mapping.items():
            model.objects.filter(industry=old).update(industry=new)


def forwards(apps, schema_editor):
    rename(apps, schema_editor, RENAMED)


def backwards(apps, schema_editor):
    rename(apps, schema_editor, {new: old for old, new in RENAMED.items()})


class Migration(migrations.Migration):
    dependencies = [
        ("jobs", "0006_job_salary_period"),
        ("jobs", "0005_rename_industries"),
    ]

    operations = [migrations.RunPython(forwards, backwards)]
