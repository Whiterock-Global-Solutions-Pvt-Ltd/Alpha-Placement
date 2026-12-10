from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from apps.core.choices import Role

from .models import User

TAKEN = "An account with this email already exists. Please log in instead."


class SessionUserSerializer(serializers.ModelSerializer):
    """The logged-in user, as the frontend's getCurrentUser() returns it."""

    has_password = serializers.SerializerMethodField()
    unread_messages = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ["id", "role", "name", "email", "has_password", "unread_messages"]

    def get_has_password(self, user):
        return user.has_usable_password()

    def get_unread_messages(self, user):
        from apps.messaging.models import Message  # avoid a circular import

        if user.role == Role.ADMIN:
            return Message.objects.filter(from_admin=False, read_at__isnull=True).count()
        return Message.objects.filter(conversation__user=user, from_admin=True, read_at__isnull=True).count()


class CredentialsSerializer(serializers.Serializer):
    """Email and password, checked for both sign-up forms."""

    email = serializers.EmailField(max_length=160, error_messages={"invalid": "Please enter a valid email address."})
    password = serializers.CharField(max_length=200, trim_whitespace=False)

    def validate_email(self, value):
        value = value.lower()
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(TAKEN)
        return value

    def validate(self, attrs):
        validate_password(attrs["password"], User(email=attrs["email"]))
        return attrs


class ChangePasswordSerializer(serializers.Serializer):
    current = serializers.CharField(required=False, allow_blank=True, trim_whitespace=False)
    password = serializers.CharField(max_length=200, trim_whitespace=False)

    def validate(self, attrs):
        user = self.context["request"].user
        # Accounts created with Google have no password yet: they may set one without the current one.
        if user.has_usable_password() and not user.check_password(attrs.get("current", "")):
            raise serializers.ValidationError({"current": "Your current password is incorrect."})
        validate_password(attrs["password"], user)
        return attrs
