"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requirePortalUser, requireUser } from "@/lib/auth";
import { attempt, idOf } from "@/lib/action-utils";
import { adminReply, replyToTeam, sendToUsers, startConversation } from "@/lib/data/messages";
import { keep, text, type FormState } from "@/lib/form";

/* Messages between the Alpha Placement team and employees / employers. */

const body = (fd: FormData) => text(fd, "body", 5000);
const subject = (fd: FormData) => text(fd, "subject", 160);

function refresh() {
  revalidatePath("/admin", "layout");
  revalidatePath("/employee", "layout");
  revalidatePath("/employer", "layout");
}

/* ----- Admin ----- */

/** Send one message to one or many people (one private thread each), optionally about a job. */
export async function sendMessage(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("admin");
  const userIds = [...new Set(fd.getAll("user_ids").map(Number).filter(Boolean))];
  if (!userIds.length) return { error: "Please choose at least one recipient.", fields: keep(fd) };
  if (!subject(fd)) return { error: "Please add a subject.", fields: keep(fd) };
  if (!body(fd)) return { error: "Please write a message.", fields: keep(fd) };

  let ids: number[] = [];
  const failed = await attempt(async () => {
    ids = await sendToUsers({ user_ids: userIds, subject: subject(fd), body: body(fd), job_id: idOf(fd, "job_id") || null });
  }, fd);
  if (failed) return failed;
  refresh();
  redirect(ids.length === 1 ? `/admin/messages/${ids[0]}` : `/admin/messages?sent=${ids.length}`);
}

export async function sendAdminReply(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("admin");
  if (!body(fd)) return { error: "Please write a message." };
  const failed = await attempt(() => adminReply(idOf(fd), body(fd)), fd);
  if (failed) return failed;
  refresh();
  return { ok: "Sent." };
}

/* ----- Employee or employer ----- */

export async function startThread(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requirePortalUser();
  if (!subject(fd)) return { error: "Please add a subject.", fields: keep(fd) };
  if (!body(fd)) return { error: "Please write a message.", fields: keep(fd) };
  let id = 0;
  const failed = await attempt(async () => {
    id = await startConversation({ subject: subject(fd), body: body(fd), job_id: idOf(fd, "job_id") || null });
  }, fd);
  if (failed) return failed;
  refresh();
  redirect(`/${user.role}/messages/${id}`);
}

export async function sendReply(_: FormState, fd: FormData): Promise<FormState> {
  await requirePortalUser();
  if (!body(fd)) return { error: "Please write a message." };
  const failed = await attempt(() => replyToTeam(idOf(fd), body(fd)), fd);
  if (failed) return failed;
  refresh();
  return { ok: "Sent." };
}
