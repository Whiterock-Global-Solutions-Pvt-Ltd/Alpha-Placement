"""Check a Google ID token with Google's tokeninfo endpoint (no extra packages needed).

The Next.js site does the Google sign-in redirect and sends us the ID token it received.
We only trust it if Google confirms it was issued for OUR client id."""
import json
from urllib.error import URLError
from urllib.parse import urlencode
from urllib.request import urlopen

from django.conf import settings

TOKENINFO_URL = "https://oauth2.googleapis.com/tokeninfo"
ISSUERS = {"accounts.google.com", "https://accounts.google.com"}


class GoogleTokenError(Exception):
    pass


def verify_id_token(id_token: str) -> dict:
    """Return {"sub", "email", "email_verified", "name"} or raise GoogleTokenError."""
    if not settings.GOOGLE_CLIENT_ID:
        raise GoogleTokenError("google_off")
    try:
        with urlopen(f"{TOKENINFO_URL}?{urlencode({'id_token': id_token})}", timeout=10) as resp:
            info = json.load(resp)
    except (URLError, ValueError, TimeoutError) as exc:
        raise GoogleTokenError("google_failed") from exc

    if info.get("aud") != settings.GOOGLE_CLIENT_ID or info.get("iss") not in ISSUERS:
        raise GoogleTokenError("google_failed")
    if not info.get("sub") or not info.get("email"):
        raise GoogleTokenError("google_failed")
    email = info["email"].lower()
    return {
        "sub": info["sub"],
        "email": email,
        "email_verified": str(info.get("email_verified")).lower() == "true",
        "name": (info.get("name") or "").strip() or email.split("@")[0],
    }
