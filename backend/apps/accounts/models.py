import hashlib
import secrets
from datetime import timedelta

from django.conf import settings
from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils import timezone

from apps.core.choices import Role

from .managers import UserManager


class User(AbstractUser):
    """One account table for employees, employers and admins (matches the frontend `users` table).

    Suspending a user = setting is_active to False (they can no longer log in).
    """

    Role = Role

    username = None
    first_name = None
    last_name = None

    name = models.CharField(max_length=120)
    email = models.EmailField("email address", unique=True)
    phone = models.CharField(max_length=40, blank=True)
    role = models.CharField(max_length=20, choices=Role.choices, default=Role.EMPLOYEE, db_index=True)
    google_id = models.CharField(max_length=255, null=True, blank=True, unique=True)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["name"]

    objects = UserManager()

    class Meta:
        ordering = ["-date_joined"]

    def __str__(self):
        return f"{self.name} <{self.email}>"

    def get_full_name(self):
        return self.name

    def get_short_name(self):
        return self.name.split(" ")[0] if self.name else self.email

    @property
    def is_admin_role(self) -> bool:
        return self.is_superuser or self.role == Role.ADMIN

    @property
    def status(self) -> str:
        """"active" or "suspended", the words the frontend uses."""
        return "active" if self.is_active else "suspended"

    def end_sessions(self):
        self.auth_tokens.all().delete()


class AuthToken(models.Model):
    """A login session. The client keeps a random token; only its SHA-256 hash is stored here,
    so a database leak does not expose usable tokens. Valid for SESSION_DAYS (default 7)."""

    key_hash = models.CharField(max_length=64, primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="auth_tokens")
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField(db_index=True)

    @staticmethod
    def hash(raw: str) -> str:
        return hashlib.sha256(raw.encode()).hexdigest()

    @classmethod
    def issue(cls, user) -> str:
        """Create a session for this user and return the raw token (shown once, never stored)."""
        now = timezone.now()
        cls.objects.filter(expires_at__lt=now).delete()
        raw = secrets.token_urlsafe(32)
        cls.objects.create(
            key_hash=cls.hash(raw), user=user,
            expires_at=now + timedelta(days=settings.SESSION_DAYS),
        )
        user.last_login = now
        user.save(update_fields=["last_login"])
        return raw
