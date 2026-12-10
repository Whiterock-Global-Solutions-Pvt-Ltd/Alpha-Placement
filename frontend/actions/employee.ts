"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { applyToJob, getApplication, setApplicationStatus } from "@/lib/data/applications";
import { updateEmployee } from "@/lib/data/employees";
import { getJob } from "@/lib/data/jobs";
import { keep, text, type FormState } from "@/lib/form";
import { readEmployee } from "@/lib/validation";

/* Actions for the employee portal. Each checks the logged-in employee itself. */

export async function saveEmployeeProfile(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser("employee");
  const profile = readEmployee(fd);
  if (typeof profile === "string") return { error: profile, fields: keep(fd) };
  updateEmployee(user.id, profile);
  revalidatePath("/employee", "layout");
  return { ok: "Your profile has been saved." };
}

export async function applyForJob(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser("employee");
  const job = getJob(Number(fd.get("jobId")));
  if (!job || job.status !== "published") return { error: "This job is no longer open." };
  if (!applyToJob(job.id, user.id, text(fd, "note", 2000))) return { error: "You have already applied for this job." };
  revalidatePath("/employee", "layout");
  revalidatePath("/admin", "layout");
  return { ok: "Application sent. We will review your profile and contact you." };
}

/** Only possible while our team has not yet shortlisted the application. */
export async function withdrawApplication(fd: FormData) {
  const user = await requireUser("employee");
  const app = getApplication(Number(fd.get("id")));
  if (app && app.employee_id === user.id && (app.status === "submitted" || app.status === "reviewing")) {
    setApplicationStatus(app.id, "withdrawn");
  }
  revalidatePath("/employee", "layout");
}
