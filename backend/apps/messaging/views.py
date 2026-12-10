from django.db import transaction
from django.db.models import Count, Prefetch, Q
from django.utils import timezone
from rest_framework import mixins, status, viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from apps.core.choices import Role
from apps.core.permissions import IsAdminRole

from .models import Conversation, Message
from .serializers import (
    AdminSendSerializer, ConversationDetailSerializer, ConversationSerializer, MessageSerializer, ReplySerializer,
    StartConversationSerializer,
)


def _conversations(unread_from_admin: bool):
    """Threads with user, job, the latest message and the number of unread messages for the viewer.
    unread_from_admin=True counts unread team messages (the user's view); False counts unread user messages (admin view)."""
    latest = Message.objects.order_by("-created_at", "-id")
    return (
        Conversation.objects.select_related("user__employer_profile", "job")
        .annotate(unread_count=Count("messages", filter=Q(messages__from_admin=unread_from_admin, messages__read_at__isnull=True)))
        .prefetch_related(Prefetch("messages", queryset=latest, to_attr="all_desc"))
        .order_by("-last_message_at", "-id")  # counted queries drop Meta.ordering
    )


def _with_latest(items):
    for c in items:
        c.latest = c.all_desc[:1]
    return items


def _add_message(conversation, sender, body, from_admin):
    msg = Message.objects.create(conversation=conversation, sender=sender, body=body, from_admin=from_admin)
    conversation.last_message_at = msg.created_at
    conversation.save(update_fields=["last_message_at"])
    return msg


def _mark_read(conversation, from_admin):
    conversation.messages.filter(from_admin=from_admin, read_at__isnull=True).update(read_at=timezone.now())


class _BaseConversationViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    filter_backends = []
    viewer_is_admin = False

    def get_serializer_class(self):
        return ConversationDetailSerializer if self.action == "retrieve" else ConversationSerializer

    def list(self, request, *args, **kwargs):
        page = self.paginate_queryset(self.get_queryset())
        data = ConversationSerializer(_with_latest(page if page is not None else list(self.get_queryset())), many=True).data
        return self.get_paginated_response(data) if page is not None else Response(data)

    def retrieve(self, request, *args, **kwargs):
        """Opening a thread marks the other side's messages as read."""
        conversation = self.get_object()
        _mark_read(conversation, from_admin=not self.viewer_is_admin)
        conversation.unread_count = 0
        conversation.latest = conversation.all_desc[:1]
        # `messages` is read fresh (oldest first), so it includes the read times just set.
        return Response(ConversationDetailSerializer(conversation).data)

    @action(detail=True, methods=["post"])
    def reply(self, request, pk=None):
        conversation = self.get_object()
        serializer = ReplySerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        with transaction.atomic():
            _mark_read(conversation, from_admin=not self.viewer_is_admin)
            msg = _add_message(conversation, request.user, serializer.validated_data["body"].strip(), self.viewer_is_admin)
        return Response(MessageSerializer(msg).data, status=status.HTTP_201_CREATED)


class MyConversationViewSet(_BaseConversationViewSet):
    """Employee or employer: my threads with the team. POST to start one; ?unread=1 for unread only."""

    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.role not in (Role.EMPLOYEE, Role.EMPLOYER):
            raise PermissionDenied("Employees and employers only.")
        qs = _conversations(unread_from_admin=True).filter(user=self.request.user)
        if self.request.query_params.get("unread"):
            qs = qs.filter(unread_count__gt=0)
        return qs

    def create(self, request):
        self.get_queryset()  # role check
        serializer = StartConversationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        d = serializer.validated_data
        with transaction.atomic():
            c = Conversation.objects.create(
                user=request.user, subject=d["subject"].strip(), job=d.get("job"),
                created_by=request.user, last_message_at=timezone.now(),
            )
            _add_message(c, request.user, d["body"].strip(), from_admin=False)
        return Response({"id": c.id}, status=status.HTTP_201_CREATED)


class AdminConversationViewSet(_BaseConversationViewSet):
    """Admin: every thread. ?q= (name, email, company, subject) ?user= ?role=employee|employer ?job= ?unread=1
    POST {"user_ids": [..], "subject", "body", "job_id"?} sends one thread to each person."""

    permission_classes = [IsAdminRole]
    viewer_is_admin = True

    def get_queryset(self):
        qs = _conversations(unread_from_admin=False)
        p = self.request.query_params
        if q := p.get("q", "").strip():
            qs = qs.filter(
                Q(subject__icontains=q) | Q(user__name__icontains=q) | Q(user__email__icontains=q)
                | Q(user__employer_profile__company__icontains=q)
            )
        if user := p.get("user"):
            qs = qs.filter(user_id=user)
        if role := p.get("role"):
            qs = qs.filter(user__role=role)
        if job := p.get("job"):
            qs = qs.filter(job_id=job)
        if p.get("unread"):
            qs = qs.filter(unread_count__gt=0)
        return qs

    def create(self, request):
        serializer = AdminSendSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        d = serializer.validated_data
        now = timezone.now()
        ids = []
        with transaction.atomic():
            for user in d["user_ids"]:
                c = Conversation.objects.create(
                    user=user, subject=d["subject"].strip(), job=d.get("job"), created_by=request.user, last_message_at=now,
                )
                _add_message(c, request.user, d["body"].strip(), from_admin=True)
                ids.append(c.id)
        return Response({"ids": ids, "sent": len(ids)}, status=status.HTTP_201_CREATED)
