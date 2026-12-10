"""Local development settings."""
from .base import *  # noqa: F401,F403
from .base import STORAGES

DEBUG = True
ALLOWED_HOSTS = ["localhost", "127.0.0.1"]

# No collectstatic needed while developing.
STORAGES["staticfiles"] = {"BACKEND": "django.contrib.staticfiles.storage.StaticFilesStorage"}
