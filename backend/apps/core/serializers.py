from rest_framework import serializers


class AccountFieldsMixin(serializers.Serializer):
    """Account fields (on the User) shown with an employee or employer profile, so each record is flat:
    {id, name, email, phone, status, created_at, last_login_at, ...profile}."""

    id = serializers.IntegerField(source="user_id", read_only=True)
    email = serializers.EmailField(source="user.email", read_only=True)
    status = serializers.CharField(source="user.status", read_only=True)
    created_at = serializers.DateTimeField(source="user.date_joined", read_only=True)
    last_login_at = serializers.DateTimeField(source="user.last_login", read_only=True)

    ACCOUNT_FIELDS = ["id", "name", "email", "phone", "status", "created_at", "last_login_at"]

    def save_account(self, instance, validated_data):
        user_data = validated_data.pop("user", {})
        if user_data:
            for field, value in user_data.items():
                setattr(instance.user, field, value)
            instance.user.save(update_fields=list(user_data))
