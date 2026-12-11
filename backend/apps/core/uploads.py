"""Upload paths: files get a random name so they cannot be guessed."""
import uuid
from pathlib import Path


def _random_name(filename: str) -> str:
    return f"{uuid.uuid4().hex}{Path(filename).suffix.lower()}"


def employee_cv_path(instance, filename):
    return f"employees/{instance.user_id}/cv/{_random_name(filename)}"


def employee_passport_path(instance, filename):
    return f"employees/{instance.user_id}/passport/{_random_name(filename)}"


def job_image_path(instance, filename):
    return f"jobs/{_random_name(filename)}"


def employer_logo_path(instance, filename):
    return f"employers/{instance.user_id}/logo/{_random_name(filename)}"
