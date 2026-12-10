import "server-only";
import { all, like, one, run } from "../db";
import type { JobStatus } from "../constants";

export type Job = {
  id: number; title: string; country: string; location: string; industry: string; route: string;
  contract: string; salary: string; description: string; requirements: string; headcount: number;
  status: JobStatus; employer_id: number | null; created_at: string; updated_at: string;
  company: string | null; applicants: number;
};

export type JobInput = Pick<Job, "title" | "country" | "location" | "industry" | "route" | "contract" | "salary" | "description" | "requirements" | "headcount">;

const SELECT = `
  SELECT j.*, e.company,
    (SELECT COUNT(*) FROM applications a WHERE a.job_id = j.id AND a.status <> 'withdrawn') AS applicants
  FROM jobs j LEFT JOIN employers e ON e.user_id = j.employer_id`;

export function listJobs(f: { status?: string; industry?: string; country?: string; q?: string; employerId?: number } = {}) {
  const where: string[] = [];
  const args: (string | number)[] = [];
  if (f.status) { where.push("j.status = ?"); args.push(f.status); }
  if (f.industry) { where.push("j.industry = ?"); args.push(f.industry); }
  if (f.country) { where.push("j.country = ?"); args.push(f.country); }
  if (f.employerId) { where.push("j.employer_id = ?"); args.push(f.employerId); }
  if (f.q) {
    where.push("(j.title LIKE ? ESCAPE '\\' OR j.location LIKE ? ESCAPE '\\' OR e.company LIKE ? ESCAPE '\\')");
    args.push(like(f.q), like(f.q), like(f.q));
  }
  return all<Job>(`${SELECT} ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY j.created_at DESC, j.id DESC`, ...args);
}

export function getJob(id: number) {
  return one<Job>(`${SELECT} WHERE j.id = ?`, id);
}

/** Number of published jobs per industry, for the public Jobs page. */
export function publishedCountByIndustry(): Record<string, number> {
  const rows = all<{ industry: string; n: number }>("SELECT industry, COUNT(*) AS n FROM jobs WHERE status = 'published' GROUP BY industry");
  return Object.fromEntries(rows.map((r) => [r.industry, r.n]));
}

export function createJob(j: JobInput, status: JobStatus, employerId: number | null) {
  run(
    `INSERT INTO jobs (title, country, location, industry, route, contract, salary, description, requirements, headcount, status, employer_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    j.title, j.country, j.location, j.industry, j.route, j.contract, j.salary, j.description, j.requirements, j.headcount, status, employerId
  );
}

export function updateJob(id: number, j: JobInput, status: JobStatus, employerId: number | null) {
  run(
    `UPDATE jobs SET title = ?, country = ?, location = ?, industry = ?, route = ?, contract = ?, salary = ?, description = ?,
       requirements = ?, headcount = ?, status = ?, employer_id = ?, updated_at = datetime('now') WHERE id = ?`,
    j.title, j.country, j.location, j.industry, j.route, j.contract, j.salary, j.description, j.requirements, j.headcount, status, employerId, id
  );
}

export function setJobStatus(id: number, status: JobStatus) {
  run("UPDATE jobs SET status = ?, updated_at = datetime('now') WHERE id = ?", status, id);
}

export function deleteJob(id: number) {
  run("DELETE FROM jobs WHERE id = ?", id);
}
