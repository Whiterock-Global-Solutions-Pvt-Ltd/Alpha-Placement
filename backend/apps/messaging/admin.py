from django.contrib import admin

from .models import Conversation, Message


class MessageInline(admin.TabularInline):
    model = Message
    extra = 0
    readonly_fields = ["sender", "from_admin", "created_at", "read_at"]


@admin.register(Conversation)
class ConversationAdmin(admin.ModelAdmin):
    list_display = ["subject", "user", "job", "last_message_at"]
    search_fields = ["subject", "user__email", "user__name"]
    list_select_related = ["user", "job"]
    raw_id_fields = ["user", "job", "created_by"]
    inlines = [MessageInline]
