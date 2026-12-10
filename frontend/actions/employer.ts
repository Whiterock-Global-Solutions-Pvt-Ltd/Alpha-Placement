"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { updateEmployer } from "@/lib/data/employers";
import { createJob, getJob, setJobStatus } from "@/lib/data/jobs";
import { keep, type FormState } from "@/lib/form";
import { readEmployer, readJob } from "@/lib/validation";

/* Actions for the employer portal. Each checks the logged-in employer itself. */

export async function saveEmployerProfile(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser("employer");
  const profile = readEmployer(fd);
  if (typeof profile === "string") return { error: profile, fields: keep(fd) };
  updateEmployer(user.id, profile);
  revalidatePath("/employer", "layout");
  return { ok: "Company profile saved." };
}

/** New vacancies wait for an admin to review and publish them. */
export async function submitVacancy(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser("employer");
  const job = readJob(fd);
  if (typeof job === "string") return { error: job, fields: keep(fd) };
  createJob(job, "pending", user.id);
  revalidatePath("/employer", "layout");
  revalidatePath("/admin", "layout");
  redirect("/employer/vacancies?submitted=1");
}

export async function closeVacancy(fd: FormData) {
  const user = await requireUser("employer");
  const job = getJob(Number(fd.get("id")));
  if (job && job.employer_id === user.id && (job.status === "published" || job.status === "pending")) {
    setJobStatus(job.id, "closed");
    revalidatePath("/jobs");
    revalidatePath("/");
    revalidatePath("/admin", "layout");
  }
  revalidatePath("/employer", "layout");
}
