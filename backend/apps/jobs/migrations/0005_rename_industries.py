"""Rename the old industry categories to the new ones on existing jobs, employees and employers."""
from django.db import migrations

# Frozen here (not imported) so this migration keeps working if apps/core/choices.py changes later.
RENAMED = {
    "Engineering & Construction": "Construction",
    "Industrial & Technical": "Automotive & Manufacturing",
    "IT & Software": "IT & Technology",
    "Transport & Logistics": "Logistics & Transportation",
    "Hospitality & Agri-food": "Hospitality",
}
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
        ("jobs", "0004_alter_job_industry"),
        ("employees", "0003_alter_employeeprofile_industry"),
        ("employers", "0002_alter_employerprofile_industry"),
    ]

    operations = [migrations.RunPython(forwards, backwards)]
