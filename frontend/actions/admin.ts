"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { attempt, idOf, quietly, refreshAll } from "@/lib/action-utils";
import { APP_STATUSES, ENQUIRY_STATUSES, JOB_STATUSES, USER_STATUSES } from "@/lib/constants";
import { updateApplication } from "@/lib/data/applications";
import { updateEmployee } from "@/lib/data/employees";
import { setEmployerVerified, updateEmployer } from "@/lib/data/employers";
import { deleteEnquiry, setEnquiryStatus } from "@/lib/data/enquiries";
import { createJob, deleteJob, removeJobImage, setJobImage, setJobStatus, updateJob } from "@/lib/data/jobs";
import { deleteUser, setUserStatus } from "@/lib/data/users";
import { keep, oneOf, text, type FormState } from "@/lib/form";
import { readEmployee, readEmployer, readJob } from "@/lib/validation";

/* Admin-only actions. Every one starts with requireUser("admin"); Django checks the role again. */

/* ----- Jobs ----- */

export async function saveJob(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("admin");
  const job = readJob(fd);
  if (typeof job === "string") return { error: job, fields: keep(fd) };
  const status = oneOf(fd, "status", JOB_STATUSES);
  const employer = idOf(fd, "employer_id") || null;

  // Optional photo or flyer: checked here first so a bad file does not leave a half-saved job.
  const upload = fd.get("image");
  const image = upload instanceof File && upload.size > 0 ? upload : null;
  if (image && !/^image\/(jpeg|png|webp)$/.test(image.type)) return { error: "The image must be a JPG, PNG or WebP file.", fields: keep(fd) };
  if (image && image.size > 5 * 1024 * 1024) return { error: "The image is too large. The maximum is 5 MB.", fields: keep(fd) };

  let id = idOf(fd);
  const failed = await attempt(async () => {
    if (id) await updateJob(id, job, status, employer);
    else id = (await createJob(job, status, employer)).id;
    if (image) await setJobImage(id, image);
    else if (fd.get("remove_image")) await removeJobImage(id);
  }, fd);
  // If the job was created but the image failed, keep its id so the next save updates it (no duplicate).
  if (failed) return id ? { ...failed, fields: { ...failed.fields, id: String(id) } } : failed;
  refreshAll();
  redirect("/admin/jobs?saved=1");
}

export async function changeJobStatus(fd: FormData) {
  await requireUser("admin");
  await quietly(() => setJobStatus(idOf(fd), oneOf(fd, "status", JOB_STATUSES)));
  refreshAll();
}

export async function removeJob(fd: FormData) {
  await requireUser("admin");
  await quietly(() => deleteJob(idOf(fd)));
  refreshAll();
  redirect("/admin/jobs");
}

/* ----- Employees and employers ----- */

/** Suspending also logs the person out everywhere (done by the API). */
export async function changeUserStatus(fd: FormData) {
  await requireUser("admin");
  await quietly(() => setUserStatus(idOf(fd), oneOf(fd, "status", USER_STATUSES)));
  refreshAll();
}

export async function removeUser(fd: FormData) {
  await requireUser("admin");
  await quietly(() => deleteUser(idOf(fd)));
  refreshAll();
  redirect(fd.get("role") === "employer" ? "/admin/employers" : "/admin/employees");
}

export async function verifyEmployer(fd: FormData) {
  await requireUser("admin");
  await quietly(() => setEmployerVerified(idOf(fd), fd.get("verified") === "1"));
  refreshAll();
}

export async function adminSaveEmployee(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("admin");
  const profile = readEmployee(fd);
  if (typeof profile === "string") return { error: profile, fields: keep(fd) };
  const failed = await attempt(() => updateEmployee(idOf(fd), profile), fd);
  if (failed) return failed;
  refreshAll();
  return { ok: "Employee details saved." };
}

export async function adminSaveEmployer(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("admin");
  const profile = readEmployer(fd);
  if (typeof profile === "string") return { error: profile, fields: keep(fd) };
  const failed = await attempt(() => updateEmployer(idOf(fd), profile), fd);
  if (failed) return failed;
  refreshAll();
  return { ok: "Employer details saved." };
}

/* ----- Applications ----- */

export async function saveApplication(fd: FormData) {
  await requireUser("admin");
  await quietly(() => updateApplication(idOf(fd), oneOf(fd, "status", APP_STATUSES), text(fd, "admin_note", 2000)));
  refreshAll();
}

/* ----- Enquiries ----- */

export async function changeEnquiryStatus(fd: FormData) {
  await requireUser("admin");
  await quietly(() => setEnquiryStatus(idOf(fd), oneOf(fd, "status", ENQUIRY_STATUSES)));
  refreshAll();
}

export async function removeEnquiry(fd: FormData) {
  await requireUser("admin");
  await quietly(() => deleteEnquiry(idOf(fd)));
  refreshAll();
}
