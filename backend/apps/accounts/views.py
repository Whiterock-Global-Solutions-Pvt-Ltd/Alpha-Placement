import secrets

from django.conf import settings
from django.contrib.auth.hashers import make_password
from django.db import IntegrityError, connection, transaction
from django.db.models import Q
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.choices import Role
from apps.core.permissions import IsAdminRole
from apps.employees.models import EmployeeProfile
from apps.employees.serializers import EmployeeSerializer
from apps.employers.models import EmployerProfile
from apps.employers.serializers import EmployerSerializer

from . import throttle
from .google import GoogleTokenError, verify_id_token
from .models import AuthToken, User
from .serializers import TAKEN, ChangePasswordSerializer, CredentialsSerializer, SessionUserSerializer

_DUMMY_HASH = make_password("dummy-password-for-timing-1")


def _session_response(user, http_status=status.HTTP_200_OK, **extra):
    token = AuthToken.issue(user)
    return Response({"token": token, "user": SessionUserSerializer(user).data, **extra}, status=http_status)


class _RegisterView(APIView):
    """Shared sign-up flow: check credentials and profile, create both, log the user in."""

    permission_classes = [AllowAny]
    role = None
    profile_serializer = None
    profile_model = None

    def post(self, request):
        creds = CredentialsSerializer(data=request.data)
        creds.is_valid(raise_exception=True)
        profile = self.profile_serializer(data=request.data)
        profile.is_valid(raise_exception=True)

        data = dict(profile.validated_data)
        user_data = data.pop("user", {})
        try:
            with transaction.atomic():
                user = User.objects.create_user(
                    creds.validated_data["email"], creds.validated_data["password"], role=self.role, **user_data,
                )
                self.profile_model.objects.create(user=user, **data)
        except IntegrityError:  # same email registered a moment earlier
            return Response({"email": [TAKEN]}, status=status.HTTP_400_BAD_REQUEST)
        return _session_response(user, status.HTTP_201_CREATED)


class RegisterEmployeeView(_RegisterView):
    role = Role.EMPLOYEE
    profile_serializer = EmployeeSerializer
    profile_model = EmployeeProfile


class RegisterEmployerView(_RegisterView):
    role = Role.EMPLOYER
    profile_serializer = EmployerSerializer
    profile_model = EmployerProfile


class LoginView(APIView):
    """Log in to one portal: the account must have the requested role."""

    permission_classes = [AllowAny]

    def post(self, request):
        email = str(request.data.get("email", "")).strip().lower()[:160]
        password = str(request.data.get("password", ""))
        role = request.data.get("role")
        if throttle.is_throttled(email):
            return Response({"detail": "Too many attempts. Please wait 15 minutes and try again."},
                            status=status.HTTP_429_TOO_MANY_REQUESTS)

        user = User.objects.filter(email__iexact=email).first() if email else None
        if user:
            ok = user.check_password(password)
        else:
            make_password(password)  # same work as a real check, so timing does not reveal unknown emails
            ok = False
        if not ok or user.role != role:
            throttle.record_failure(email)
            return Response({"detail": "Email or password is incorrect."}, status=status.HTTP_400_BAD_REQUEST)
        if not user.is_active:
            return Response({"detail": "This account is suspended. Please contact us."}, status=status.HTTP_403_FORBIDDEN)

        throttle.clear_failures(email)
        return _session_response(user)


class GoogleLoginView(APIView):
    """Employees and employers. The frontend sends the Google ID token and the portal ("role");
    we verify the token with Google.
    - Google account already linked, or an account with the same email and role: log in (and link).
    - Email used by an account with another role (or an admin): refused.
    - New email: create an account for that portal with an empty profile."""

    permission_classes = [AllowAny]
    PROFILES = {Role.EMPLOYEE: EmployeeProfile, Role.EMPLOYER: EmployerProfile}

    def post(self, request):
        def fail(code):
            return Response({"code": code}, status=status.HTTP_400_BAD_REQUEST)

        role = request.data.get("role") or Role.EMPLOYEE
        if role not in self.PROFILES:
            return fail("google_failed")
        try:
            profile = verify_id_token(str(request.data.get("id_token", "")))
        except GoogleTokenError as exc:
            return fail(str(exc))
        if not profile["email_verified"]:
            return fail("google_unverified")

        user = User.objects.filter(google_id=profile["sub"]).first()
        linked = user is not None
        if not user:
            user = User.objects.filter(email__iexact=profile["email"]).first()

        if user:
            if user.role != role or user.is_admin_role:
                return fail("other_role")
            if not user.is_active:
                return fail("suspended")
            if not linked:
                user.google_id = profile["sub"]
                user.save(update_fields=["google_id"])
            return _session_response(user, is_new=False)

        try:
            with transaction.atomic():
                user = User.objects.create_user(
                    profile["email"], None, role=role, name=profile["name"][:120], google_id=profile["sub"],
                )
                self.PROFILES[role].objects.create(user=user)
        except IntegrityError:
            return fail("google_failed")
        return _session_response(user, status.HTTP_201_CREATED, is_new=True)


def admin_exists() -> bool:
    return User.objects.filter(Q(role=Role.ADMIN) | Q(is_superuser=True)).exists()


def _setup_key_required() -> bool:
    return bool(settings.ADMIN_SETUP_KEY) or not settings.DEBUG


class AdminSetupView(APIView):
    """Create the first admin account from the admin log-in page.
    GET  -> {"needed": bool, "key_required": bool, "enabled": bool}
    POST -> {name, email, password, key}: works only while no admin exists, then never again."""

    permission_classes = [AllowAny]
    THROTTLE_KEY = "admin-setup"

    def get(self, request):
        needed = not admin_exists()
        enabled = needed and (settings.DEBUG or bool(settings.ADMIN_SETUP_KEY))
        return Response({"needed": needed, "key_required": _setup_key_required(), "enabled": enabled})

    def post(self, request):
        gone = Response({"detail": "An admin account already exists. Please log in."}, status=status.HTTP_403_FORBIDDEN)
        if admin_exists():
            return gone
        if not settings.DEBUG and not settings.ADMIN_SETUP_KEY:
            return Response({"detail": "Admin setup is turned off. Set ADMIN_SETUP_KEY in the backend .env."},
                            status=status.HTTP_403_FORBIDDEN)
        if throttle.is_throttled(self.THROTTLE_KEY):
            return Response({"detail": "Too many attempts. Please wait 15 minutes and try again."},
                            status=status.HTTP_429_TOO_MANY_REQUESTS)
        if settings.ADMIN_SETUP_KEY and not secrets.compare_digest(
            str(request.data.get("key", "")).encode(), settings.ADMIN_SETUP_KEY.encode()
        ):
            throttle.record_failure(self.THROTTLE_KEY)
            return Response({"detail": "The setup key is incorrect."}, status=status.HTTP_400_BAD_REQUEST)

        name = str(request.data.get("name", "")).strip()[:120]
        if not name:
            return Response({"name": ["Please enter your name."]}, status=status.HTTP_400_BAD_REQUEST)
        creds = CredentialsSerializer(data=request.data)
        creds.is_valid(raise_exception=True)

        with transaction.atomic():
            # One request at a time: two people submitting together cannot both become admin.
            if connection.vendor == "postgresql":
                with connection.cursor() as cur:
                    cur.execute("SELECT pg_advisory_xact_lock(724001)")
            if admin_exists():
                return gone
            try:
                user = User.objects.create_superuser(
                    creds.validated_data["email"], creds.validated_data["password"], name=name,
                )
            except IntegrityError:
                return Response({"email": [TAKEN]}, status=status.HTTP_400_BAD_REQUEST)
        throttle.clear_failures(self.THROTTLE_KEY)
        return _session_response(user, status.HTTP_201_CREATED)


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        if isinstance(request.auth, AuthToken):
            request.auth.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(SessionUserSerializer(request.user).data)


class ChangePasswordView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        user = request.user
        had_password = user.has_usable_password()
        user.set_password(serializer.validated_data["password"])
        user.save(update_fields=["password"])
        # Log out every other device; keep this session.
        current = request.auth.key_hash if isinstance(request.auth, AuthToken) else None
        user.auth_tokens.exclude(key_hash=current).delete()
        message = "Password changed." if had_password else "Password set. You can now also log in with your email."
        return Response({"detail": message})


class AdminUserViewSet(mixins.DestroyModelMixin, viewsets.GenericViewSet):
    """Admin: suspend, reactivate or delete an employee or employer account. Admin accounts are protected."""

    permission_classes = [IsAdminRole]
    queryset = User.objects.exclude(role=Role.ADMIN).exclude(is_superuser=True)

    @action(detail=True, methods=["post"])
    def status(self, request, pk=None):
        user = self.get_object()
        new_status = request.data.get("status")
        if new_status not in ("active", "suspended"):
            return Response({"status": ["Must be active or suspended."]}, status=status.HTTP_400_BAD_REQUEST)
        user.is_active = new_status == "active"
        user.save(update_fields=["is_active"])
        if not user.is_active:
            user.end_sessions()
        return Response({"id": user.id, "status": user.status})
