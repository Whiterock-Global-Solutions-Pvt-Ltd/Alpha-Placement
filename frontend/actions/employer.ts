"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { attempt, idOf, quietly, refreshAll } from "@/lib/action-utils";
import { updateMyEmployer } from "@/lib/data/employers";
import { closeVacancy as close, createVacancy } from "@/lib/data/jobs";
import { keep, type FormState } from "@/lib/form";
import { readEmployer, readJob } from "@/lib/validation";

/* Actions for the employer portal. Each checks the logged-in employer; Django checks again. */

export async function saveEmployerProfile(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("employer");
  const profile = readEmployer(fd);
  if (typeof profile === "string") return { error: profile, fields: keep(fd) };
  const failed = await attempt(() => updateMyEmployer(profile), fd);
  if (failed) return failed;
  revalidatePath("/employer", "layout");
  return { ok: "Company profile saved." };
}

/** New vacancies wait for an admin to review and publish them. */
export async function submitVacancy(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("employer");
  const job = readJob(fd);
  if (typeof job === "string") return { error: job, fields: keep(fd) };
  const failed = await attempt(() => createVacancy(job), fd);
  if (failed) return failed;
  revalidatePath("/employer", "layout");
  revalidatePath("/admin", "layout");
  redirect("/employer/vacancies?submitted=1");
}

export async function closeVacancy(fd: FormData) {
  await requireUser("employer");
  await quietly(() => close(idOf(fd)));
  refreshAll();
}
