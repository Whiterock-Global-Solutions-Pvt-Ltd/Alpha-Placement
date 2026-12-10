import "server-only";
import { api, apiList, apiOne } from "../api";

/* Message threads between the Alpha Placement team and one employee or employer.
   Employees and employers never message each other directly. */

export type Message = { id: number; from_admin: boolean; sender_name: string; body: string; created_at: string; read_at: string | null };

export type Conversation = {
  id: number; subject: string; user_id: number; user_name: string; user_email: string; user_role: "employee" | "employer";
  company: string | null; job_id: number | null; job_title: string | null;
  last_message: string; last_from_admin: boolean | null; unread: number; created_at: string; last_message_at: string;
};

export type ConversationDetail = Conversation & { messages: Message[] };

/* ----- Admin ----- */

export function listConversations(f: { q?: string; user?: number; role?: string; job?: number; unread?: boolean } = {}) {
  return apiList<Conversation>("/admin/conversations/", { ...f, unread: f.unread ? 1 : undefined });
}

/** Opening a thread marks the user's messages as read. */
export function getConversation(id: number) {
  return apiOne<ConversationDetail>(`/admin/conversations/${id}/`);
}

/** One thread per person. Returns the new thread ids. */
export async function sendToUsers(m: { user_ids: number[]; subject: string; body: string; job_id: number | null }) {
  return (await api<{ ids: number[]; sent: number }>("/admin/conversations/", { method: "POST", body: m })).ids;
}

export async function adminReply(id: number, body: string) {
  await api(`/admin/conversations/${id}/reply/`, { method: "POST", body: { body } });
}

/* ----- The logged-in employee or employer ----- */

export function listMyConversations() {
  return apiList<Conversation>("/messages/");
}

/** Opening a thread marks the team's messages as read. */
export function getMyConversation(id: number) {
  return apiOne<ConversationDetail>(`/messages/${id}/`);
}

export async function startConversation(m: { subject: string; body: string; job_id?: number | null }) {
  return (await api<{ id: number }>("/messages/", { method: "POST", body: m })).id;
}

export async function replyToTeam(id: number, body: string) {
  await api(`/messages/${id}/reply/`, { method: "POST", body: { body } });
}
