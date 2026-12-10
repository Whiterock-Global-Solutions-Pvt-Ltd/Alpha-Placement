from django.utils import timezone
from rest_framework.authentication import BaseAuthentication, get_authorization_header
from rest_framework.exceptions import AuthenticationFailed

from .models import AuthToken


class TokenAuthentication(BaseAuthentication):
    """Reads "Authorization: Token <raw token>" and finds the matching, unexpired session."""

    keyword = "Token"

    def authenticate(self, request):
        parts = get_authorization_header(request).split()
        if not parts or parts[0].lower() != self.keyword.lower().encode():
            return None
        if len(parts) != 2:
            raise AuthenticationFailed("Invalid token header.")
        try:
            raw = parts[1].decode()
        except UnicodeError:
            raise AuthenticationFailed("Invalid token header.")

        token = (
            AuthToken.objects.select_related("user")
            .filter(key_hash=AuthToken.hash(raw), expires_at__gt=timezone.now())
            .first()
        )
        if not token or not token.user.is_active:
            raise AuthenticationFailed("Your session has ended. Please log in again.")
        return token.user, token

    def authenticate_header(self, request):
        return self.keyword
