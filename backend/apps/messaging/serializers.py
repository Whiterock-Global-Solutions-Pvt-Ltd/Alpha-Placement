from rest_framework import serializers

from apps.accounts.models import User
from apps.core.choices import Role
from apps.jobs.models import Job

from .models import Conversation, Message


class MessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.SerializerMethodField()

    class Meta:
        model = Message
        fields = ["id", "from_admin", "sender_name", "body", "created_at", "read_at"]

    def get_sender_name(self, m):
        if m.from_admin:
            return "Alpha Placement"
        return m.sender.name if m.sender else "Deleted user"


class ConversationSerializer(serializers.ModelSerializer):
    """A thread in a list: who it is with, what about, the last message and how many are unread."""

    user_id = serializers.IntegerField(read_only=True)
    user_name = serializers.CharField(source="user.name", read_only=True)
    user_email = serializers.EmailField(source="user.email", read_only=True)
    user_role = serializers.CharField(source="user.role", read_only=True)
    company = serializers.SerializerMethodField()
    job_id = serializers.IntegerField(read_only=True)
    job_title = serializers.CharField(source="job.title", read_only=True, default=None)
    last_message = serializers.SerializerMethodField()
    last_from_admin = serializers.SerializerMethodField()
    unread = serializers.IntegerField(source="unread_count", read_only=True, default=0)

    class Meta:
        model = Conversation
        fields = [
            "id", "subject", "user_id", "user_name", "user_email", "user_role", "company",
            "job_id", "job_title", "last_message", "last_from_admin", "unread", "created_at", "last_message_at",
        ]

    def get_company(self, c):
        profile = getattr(c.user, "employer_profile", None) if c.user.role == Role.EMPLOYER else None
        return profile.company if profile else None

    def _last(self, c):
        # Prefetched as c.latest (one message); falls back to a query.
        latest = getattr(c, "latest", None)
        if latest is not None:
            return latest[0] if latest else None
        return c.messages.order_by("-created_at", "-id").first()

    def get_last_message(self, c):
        m = self._last(c)
        return m.body[:140] if m else ""

    def get_last_from_admin(self, c):
        m = self._last(c)
        return m.from_admin if m else None


class ConversationDetailSerializer(ConversationSerializer):
    messages = MessageSerializer(many=True, read_only=True)

    class Meta(ConversationSerializer.Meta):
        fields = [*ConversationSerializer.Meta.fields, "messages"]


class ReplySerializer(serializers.Serializer):
    body = serializers.CharField(max_length=5000, error_messages={"blank": "Please write a message.", "required": "Please write a message."})


class StartConversationSerializer(ReplySerializer):
    """Employee/employer starts a thread with the team."""

    subject = serializers.CharField(max_length=160, error_messages={"blank": "Please add a subject.", "required": "Please add a subject."})
    job_id = serializers.PrimaryKeyRelatedField(source="job", queryset=Job.objects.all(), required=False, allow_null=True)


class AdminSendSerializer(StartConversationSerializer):
    """Admin sends a message to one or many employees/employers: one thread each."""

    user_ids = serializers.PrimaryKeyRelatedField(
        many=True, queryset=User.objects.filter(role__in=[Role.EMPLOYEE, Role.EMPLOYER]),
        error_messages={"empty": "Please choose at least one recipient."},
        allow_empty=False,
    )

    def validate_user_ids(self, users):
        if len(users) > 500:
            raise serializers.ValidationError("Send to at most 500 people at once.")
        return users
