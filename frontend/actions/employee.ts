"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { attempt, idOf, quietly } from "@/lib/action-utils";
import { applyToJob, withdrawApplication as withdraw } from "@/lib/data/applications";
import { removeMyCv, updateMyEmployee, uploadMyCv } from "@/lib/data/employees";
import { keep, text, type FormState } from "@/lib/form";
import { readEmployee } from "@/lib/validation";

/* Actions for the employee portal. Each checks the logged-in employee; Django checks again. */

export async function saveEmployeeProfile(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("employee");
  const profile = readEmployee(fd);
  if (typeof profile === "string") return { error: profile, fields: keep(fd) };
  const failed = await attempt(() => updateMyEmployee(profile), fd);
  if (failed) return failed;
  revalidatePath("/employee", "layout");
  return { ok: "Your profile has been saved." };
}

const CV_MAX_MB = 5;

/** Upload or replace the CV (PDF or Word, up to 5 MB). Django checks the file again. */
export async function uploadCv(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("employee");
  const file = fd.get("cv");
  if (!(file instanceof File) || file.size === 0) return { error: "Please choose your CV file." };
  if (!/\.(pdf|docx?)$/i.test(file.name)) return { error: "Please upload a PDF or Word file (.pdf, .doc or .docx)." };
  if (file.size > CV_MAX_MB * 1024 * 1024) return { error: `The file is too large. The maximum is ${CV_MAX_MB} MB.` };
  const failed = await attempt(() => uploadMyCv(file));
  if (failed) return failed;
  revalidatePath("/employee", "layout");
  revalidatePath("/admin", "layout");
  return { ok: "Your CV has been uploaded." };
}

export async function removeCv() {
  await requireUser("employee");
  await quietly(() => removeMyCv());
  revalidatePath("/employee", "layout");
  revalidatePath("/admin", "layout");
}

export async function applyForJob(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("employee");
  const failed = await attempt(() => applyToJob(idOf(fd, "jobId"), text(fd, "note", 2000)));
  if (failed) return failed;
  revalidatePath("/employee", "layout");
  revalidatePath("/admin", "layout");
  return { ok: "Application sent. We will review your profile and contact you." };
}

/** Only possible while our team has not yet shortlisted the application. */
export async function withdrawApplication(fd: FormData) {
  await requireUser("employee");
  await quietly(() => withdraw(idOf(fd)));
  revalidatePath("/employee", "layout");
  revalidatePath("/admin", "layout");
}
