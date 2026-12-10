import "server-only";
import { all, like, one, run } from "../db";
import type { AppStatus } from "../constants";

export type Application = {
  id: number; job_id: number; employee_id: number; status: AppStatus; cover_note: string; admin_note: string;
  created_at: string; updated_at: string;
  job_title: string; job_country: string; job_location: string; employee_name: string; employee_email: string;
};

const SELECT = `
  SELECT a.*, j.title AS job_title, j.country AS job_country, j.location AS job_location,
    u.name AS employee_name, u.email AS employee_email
  FROM applications a JOIN jobs j ON j.id = a.job_id JOIN users u ON u.id = a.employee_id`;

export function listApplications(f: { status?: string; employeeId?: number; jobId?: number; q?: string } = {}) {
  const where: string[] = [];
  const args: (string | number)[] = [];
  if (f.status) { where.push("a.status = ?"); args.push(f.status); }
  if (f.employeeId) { where.push("a.employee_id = ?"); args.push(f.employeeId); }
  if (f.jobId) { where.push("a.job_id = ?"); args.push(f.jobId); }
  if (f.q) {
    where.push("(u.name LIKE ? ESCAPE '\\' OR u.email LIKE ? ESCAPE '\\' OR j.title LIKE ? ESCAPE '\\')");
    args.push(like(f.q), like(f.q), like(f.q));
  }
  return all<Application>(`${SELECT} ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY a.created_at DESC, a.id DESC`, ...args);
}

export function getApplication(id: number) {
  return one<Application>(`${SELECT} WHERE a.id = ?`, id);
}

/** Apply, or apply again after withdrawing. False if an active application already exists. */
export function applyToJob(jobId: number, employeeId: number, note: string) {
  const existing = one<{ id: number; status: string }>("SELECT id, status FROM applications WHERE job_id = ? AND employee_id = ?", jobId, employeeId);
  if (existing && existing.status !== "withdrawn") return false;
  if (existing) run("UPDATE applications SET status = 'submitted', cover_note = ?, updated_at = datetime('now') WHERE id = ?", note, existing.id);
  else run("INSERT INTO applications (job_id, employee_id, cover_note) VALUES (?, ?, ?)", jobId, employeeId, note);
  return true;
}

export function setApplicationStatus(id: number, status: AppStatus) {
  run("UPDATE applications SET status = ?, updated_at = datetime('now') WHERE id = ?", status, id);
}

export function updateApplication(id: number, status: AppStatus, adminNote: string) {
  run("UPDATE applications SET status = ?, admin_note = ?, updated_at = datetime('now') WHERE id = ?", status, adminNote, id);
}
