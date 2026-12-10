"""Login throttling: 5 failed attempts per email per 15 minutes (same rule as the old frontend).
Uses Django's cache; with several server processes, configure a shared cache (Redis) to share counts."""
from django.core.cache import cache

LIMIT = 5
WINDOW = 15 * 60


def _key(email):
    return f"login-fail:{email}"


def is_throttled(email: str) -> bool:
    return cache.get(_key(email), 0) >= LIMIT


def record_failure(email: str):
    key = _key(email)
    if cache.add(key, 1, WINDOW):
        return
    try:
        cache.incr(key)
    except ValueError:
        cache.set(key, 1, WINDOW)


def clear_failures(email: str):
    cache.delete(_key(email))
