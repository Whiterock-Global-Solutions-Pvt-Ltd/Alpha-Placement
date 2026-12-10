import "server-only";
import { api, apiList, apiOne } from "../api";
import type { JobStatus } from "../constants";

export type Job = {
  id: number; title: string; country: string; location: string; industry: string; route: string;
  contract: string; salary: string; description: string; requirements: string; headcount: number;
  status: JobStatus; employer_id: number | null; created_at: string; updated_at: string; published_at: string | null;
  company: string | null; applicants: number;
};

export type JobInput = Pick<Job, "title" | "country" | "location" | "industry" | "route" | "contract" | "salary" | "description" | "requirements" | "headcount">;

type JobFilter = { status?: string; industry?: string; country?: string; q?: string; employerId?: number };

/* ----- Admin: every job ----- */

export function listJobs(f: JobFilter = {}) {
  const { employerId, ...rest } = f;
  return apiList<Job>("/admin/jobs/", { ...rest, employer: employerId });
}

export function getJob(id: number) {
  return apiOne<Job>(`/admin/jobs/${id}/`);
}

export async function createJob(j: JobInput, status: JobStatus, employerId: number | null) {
  return api<Job>("/admin/jobs/", { method: "POST", body: { ...j, status, employer_id: employerId } });
}

export async function updateJob(id: number, j: JobInput, status: JobStatus, employerId: number | null) {
  await api(`/admin/jobs/${id}/`, { method: "PATCH", body: { ...j, status, employer_id: employerId } });
}

export async function setJobStatus(id: number, status: JobStatus) {
  await api(`/admin/jobs/${id}/`, { method: "PATCH", body: { status } });
}

export async function deleteJob(id: number) {
  await api(`/admin/jobs/${id}/`, { method: "DELETE" });
}

/* ----- Employees: published jobs ----- */

export function listOpenJobs(f: { industry?: string; country?: string; q?: string } = {}) {
  return apiList<Job>("/jobs/", f);
}

/** A published job, or a closed one this employee applied for. */
export function getOpenJob(id: number) {
  return apiOne<Job>(`/jobs/${id}/`);
}

/* ----- Employers: their own vacancies ----- */

export function listMyVacancies() {
  return apiList<Job>("/employer/vacancies/");
}

export function getMyVacancy(id: number) {
  return apiOne<Job>(`/employer/vacancies/${id}/`);
}

/** New vacancies wait as "pending" until an admin publishes them. */
export async function createVacancy(j: JobInput) {
  await api("/employer/vacancies/", { method: "POST", body: j });
}

export async function closeVacancy(id: number) {
  await api(`/employer/vacancies/${id}/close/`, { method: "POST" });
}

/* ----- Public ----- */

/** Number of published jobs per industry, for the public pages. Cached for a minute; {} if the API is down. */
export async function publishedCountByIndustry(): Promise<Record<string, number>> {
  try {
    return await api<Record<string, number>>("/jobs/counts/", { revalidate: 60 });
  } catch (e) {
    console.error("Could not load job counts:", e);
    return {};
  }
}
