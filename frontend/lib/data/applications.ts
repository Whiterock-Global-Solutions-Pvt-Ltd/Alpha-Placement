import "server-only";
import { api, apiList } from "../api";
import type { AppStatus } from "../constants";

export type Application = {
  id: number; job_id: number; employee_id: number; status: AppStatus; cover_note: string; admin_note: string;
  created_at: string; updated_at: string;
  job_title: string; job_country: string; job_location: string; employee_name: string; employee_email: string;
};

/* ----- Admin ----- */

export function listApplications(f: { status?: string; employeeId?: number; jobId?: number; q?: string } = {}) {
  return apiList<Application>("/admin/applications/", { status: f.status, q: f.q, employee: f.employeeId, job: f.jobId });
}

export async function updateApplication(id: number, status: AppStatus, adminNote: string) {
  await api(`/admin/applications/${id}/`, { method: "PATCH", body: { status, admin_note: adminNote } });
}

/* ----- The logged-in employee (no admin_note) ----- */

export function listMyApplications(f: { jobId?: number } = {}) {
  return apiList<Omit<Application, "admin_note">>("/employee/applications/", { job: f.jobId });
}

/** Apply, or apply again after withdrawing. Throws ApiError with a message if not allowed. */
export async function applyToJob(jobId: number, note: string) {
  await api("/employee/applications/", { method: "POST", body: { job_id: jobId, cover_note: note } });
}

/** Only possible while our team has not yet shortlisted the application (checked by the API). */
export async function withdrawApplication(id: number) {
  await api(`/employee/applications/${id}/withdraw/`, { method: "POST" });
}
