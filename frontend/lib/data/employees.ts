import "server-only";
import { api, apiList, apiOne } from "../api";
import type { UserStatus } from "../constants";

export type Employee = {
  id: number; name: string; email: string; phone: string; status: UserStatus; created_at: string; last_login_at: string | null;
  current_country: string; occupation: string; industry: string; experience_years: number;
  qualification: string; languages: string; preferred_country: string; about: string;
  cv: string | null; passport: string | null;
  applications: number;
};

export type EmployeeInput = Pick<Employee, "name" | "phone" | "current_country" | "occupation" | "industry" | "experience_years" | "qualification" | "languages" | "preferred_country" | "about">;

/* ----- Admin ----- */

export function listEmployees(f: { q?: string; industry?: string; status?: string } = {}) {
  return apiList<Employee>("/admin/employees/", f);
}

export function getEmployee(id: number) {
  return apiOne<Employee>(`/admin/employees/${id}/`);
}

export async function updateEmployee(id: number, p: EmployeeInput) {
  await api(`/admin/employees/${id}/`, { method: "PATCH", body: p });
}

/* ----- The logged-in employee ----- */

export async function getMyEmployee() {
  return api<Employee>("/employee/profile/");
}

export async function updateMyEmployee(p: EmployeeInput) {
  await api("/employee/profile/", { method: "PATCH", body: p });
}
