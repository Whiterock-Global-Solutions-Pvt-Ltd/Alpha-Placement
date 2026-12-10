import "server-only";
import { api, apiList, apiOne } from "../api";
import type { UserStatus } from "../constants";

export type Employer = {
  id: number; name: string; email: string; phone: string; status: UserStatus; created_at: string; last_login_at: string | null;
  company: string; country: string; industry: string; website: string; company_size: string; about: string;
  logo: string | null; verified: boolean;
  vacancies: number;
};

export type EmployerInput = Pick<Employer, "name" | "phone" | "company" | "country" | "industry" | "website" | "company_size" | "about">;

/* ----- Admin ----- */

/** status may be "active", "suspended" or "unverified". */
export function listEmployers(f: { q?: string; industry?: string; status?: string } = {}) {
  return apiList<Employer>("/admin/employers/", f);
}

export function getEmployer(id: number) {
  return apiOne<Employer>(`/admin/employers/${id}/`);
}

export async function updateEmployer(id: number, p: EmployerInput) {
  await api(`/admin/employers/${id}/`, { method: "PATCH", body: p });
}

export async function setEmployerVerified(id: number, verified: boolean) {
  await api(`/admin/employers/${id}/verify/`, { method: "POST", body: { verified } });
}

/* ----- The logged-in employer ----- */

export async function getMyEmployer() {
  return api<Employer>("/employer/profile/");
}

export async function updateMyEmployer(p: EmployerInput) {
  await api("/employer/profile/", { method: "PATCH", body: p });
}
