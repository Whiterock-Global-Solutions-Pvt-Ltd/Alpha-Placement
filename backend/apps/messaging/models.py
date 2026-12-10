from django.conf import settings
from django.db import models


class Conversation(models.Model):
    """A message thread between the Alpha Placement team and ONE employee or employer.
    Employees and employers never message each other directly. A thread can be about a job."""

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="conversations")
    subject = models.CharField(max_length=160)
    job = models.ForeignKey("jobs.Job", on_delete=models.SET_NULL, null=True, blank=True, related_name="conversations")
    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="+",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    last_message_at = models.DateTimeField(db_index=True)

    class Meta:
        ordering = ["-last_message_at", "-id"]

    def __str__(self):
        return f"{self.subject} ({self.user})"


class Message(models.Model):
    conversation = models.ForeignKey(Conversation, on_delete=models.CASCADE, related_name="messages")
    sender = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name="+")
    from_admin = models.BooleanField(help_text="True when sent by the Alpha Placement team")
    body = models.TextField(max_length=5000)
    created_at = models.DateTimeField(auto_now_add=True)
    read_at = models.DateTimeField(null=True, blank=True, help_text="When the other side opened it")

    class Meta:
        ordering = ["created_at", "id"]
        indexes = [
            # Fast unread counts for menu badges.
            models.Index(fields=["from_admin", "read_at"], name="msg_unread_idx"),
        ]

    def __str__(self):
        return self.body[:60]
