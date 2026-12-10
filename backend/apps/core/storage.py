"""AWS S3 storage classes.

- PrivateMediaStorage (default): CVs, passports, documents. Files are never
  public; Django hands out signed links that expire (AWS_QUERYSTRING_EXPIRE).
- PublicMediaStorage: company logos and other public images, stored under
  the "public/" prefix. Needs a bucket policy allowing read on public/*.
"""
from django.conf import settings
from django.core.files.storage import default_storage
from storages.backends.s3 import S3Storage


class PrivateMediaStorage(S3Storage):
    location = "private"
    default_acl = None
    file_overwrite = False
    querystring_auth = True


class PublicMediaStorage(S3Storage):
    location = "public"
    default_acl = None
    file_overwrite = False
    querystring_auth = False


def public_storage():
    """Use for public files: S3 public prefix in production, local disk in dev."""
    if settings.USE_S3:
        return PublicMediaStorage()
    return default_storage
