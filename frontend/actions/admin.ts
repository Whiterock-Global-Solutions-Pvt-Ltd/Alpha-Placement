"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { destroyUserSessions, requireUser } from "@/lib/auth";
import { APP_STATUSES, ENQUIRY_STATUSES, JOB_STATUSES, USER_STATUSES } from "@/lib/constants";
import { updateApplication } from "@/lib/data/applications";
import { updateEmployee } from "@/lib/data/employees";
import { getEmployer, setEmployerVerified, updateEmployer } from "@/lib/data/employers";
import { deleteEnquiry, setEnquiryStatus } from "@/lib/data/enquiries";
import { createJob, deleteJob, setJobStatus, updateJob } from "@/lib/data/jobs";
import { deleteUser, setUserStatus } from "@/lib/data/users";
import { keep, oneOf, text, type FormState } from "@/lib/form";
import { readEmployee, readEmployer, readJob } from "@/lib/validation";

/* Admin-only actions. Every one starts with requireUser("admin"). */

const idOf = (fd: FormData) => Number(fd.get("id")) || 0;

/** Refresh the admin area, both portals and the public pages that show job counts. */
function refresh() {
  revalidatePath("/admin", "layout");
  revalidatePath("/employee", "layout");
  revalidatePath("/employer", "layout");
  revalidatePath("/jobs");
  revalidatePath("/");
}

/* ----- Jobs ----- */

export async function saveJob(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("admin");
  const job = readJob(fd);
  if (typeof job === "string") return { error: job, fields: keep(fd) };
  const status = oneOf(fd, "status", JOB_STATUSES);
  const employerId = Number(fd.get("employer_id")) || 0;
  const employer = employerId && getEmployer(employerId) ? employerId : null;

  const id = idOf(fd);
  if (id) updateJob(id, job, status, employer);
  else createJob(job, status, employer);
  refresh();
  redirect("/admin/jobs?saved=1");
}

export async function changeJobStatus(fd: FormData) {
  await requireUser("admin");
  setJobStatus(idOf(fd), oneOf(fd, "status", JOB_STATUSES));
  refresh();
}

export async function removeJob(fd: FormData) {
  await requireUser("admin");
  deleteJob(idOf(fd));
  refresh();
  redirect("/admin/jobs");
}

/* ----- Employees and employers ----- */

export async function changeUserStatus(fd: FormData) {
  await requireUser("admin");
  const status = oneOf(fd, "status", USER_STATUSES);
  setUserStatus(idOf(fd), status);
  if (status === "suspended") destroyUserSessions(idOf(fd));
  refresh();
}

export async function removeUser(fd: FormData) {
  await requireUser("admin");
  deleteUser(idOf(fd));
  refresh();
  redirect(fd.get("role") === "employer" ? "/admin/employers" : "/admin/employees");
}

export async function verifyEmployer(fd: FormData) {
  await requireUser("admin");
  setEmployerVerified(idOf(fd), fd.get("verified") === "1");
  refresh();
}

export async function adminSaveEmployee(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("admin");
  const profile = readEmployee(fd);
  if (typeof profile === "string") return { error: profile, fields: keep(fd) };
  updateEmployee(idOf(fd), profile);
  refresh();
  return { ok: "Employee details saved." };
}

export async function adminSaveEmployer(_: FormState, fd: FormData): Promise<FormState> {
  await requireUser("admin");
  const profile = readEmployer(fd);
  if (typeof profile === "string") return { error: profile, fields: keep(fd) };
  updateEmployer(idOf(fd), profile);
  refresh();
  return { ok: "Employer details saved." };
}

/* ----- Applications ----- */

export async function saveApplication(fd: FormData) {
  await requireUser("admin");
  updateApplication(idOf(fd), oneOf(fd, "status", APP_STATUSES), text(fd, "admin_note", 2000));
  refresh();
}

/* ----- Enquiries ----- */

export async function changeEnquiryStatus(fd: FormData) {
  await requireUser("admin");
  setEnquiryStatus(idOf(fd), oneOf(fd, "status", ENQUIRY_STATUSES));
  refresh();
}

export async function removeEnquiry(fd: FormData) {
  await requireUser("admin");
  deleteEnquiry(idOf(fd));
  refresh();
}
