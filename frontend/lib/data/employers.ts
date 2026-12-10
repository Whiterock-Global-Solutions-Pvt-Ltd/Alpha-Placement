import "server-only";
import { all, like, one, run } from "../db";
import type { UserStatus } from "../constants";

export type Employer = {
  id: number; name: string; email: string; phone: string; status: UserStatus; created_at: string; last_login_at: string | null;
  company: string; country: string; industry: string; website: string; company_size: string; about: string; verified: number;
  vacancies: number;
};

export type EmployerInput = Pick<Employer, "name" | "phone" | "company" | "country" | "industry" | "website" | "company_size" | "about">;

const SELECT = `
  SELECT u.id, u.name, u.email, u.phone, u.status, u.created_at, u.last_login_at,
    p.company, p.country, p.industry, p.website, p.company_size, p.about, p.verified,
    (SELECT COUNT(*) FROM jobs j WHERE j.employer_id = u.id) AS vacancies
  FROM users u JOIN employers p ON p.user_id = u.id`;

/** status may be "active", "suspended" or "unverified". */
export function listEmployers(f: { q?: string; industry?: string; status?: string } = {}) {
  const where = ["u.role = 'employer'"];
  const args: string[] = [];
  if (f.q) {
    where.push("(p.company LIKE ? ESCAPE '\\' OR u.name LIKE ? ESCAPE '\\' OR u.email LIKE ? ESCAPE '\\')");
    args.push(like(f.q), like(f.q), like(f.q));
  }
  if (f.industry) { where.push("p.industry = ?"); args.push(f.industry); }
  if (f.status === "unverified") where.push("p.verified = 0");
  else if (f.status) { where.push("u.status = ?"); args.push(f.status); }
  return all<Employer>(`${SELECT} WHERE ${where.join(" AND ")} ORDER BY u.created_at DESC, u.id DESC`, ...args);
}

export function getEmployer(id: number) {
  return one<Employer>(`${SELECT} WHERE u.id = ? AND u.role = 'employer'`, id);
}

/** Call inside transaction(): writes the account and the company profile. */
export function createEmployer(email: string, passwordHash: string, p: EmployerInput) {
  const id = Number(run("INSERT INTO users (role, name, email, phone, password_hash) VALUES ('employer', ?, ?, ?, ?)", p.name, email, p.phone, passwordHash).lastInsertRowid);
  run(
    "INSERT INTO employers (user_id, company, country, industry, website, company_size, about) VALUES (?, ?, ?, ?, ?, ?, ?)",
    id, p.company, p.country, p.industry, p.website, p.company_size, p.about
  );
  return id;
}

export function updateEmployer(id: number, p: EmployerInput) {
  run("UPDATE users SET name = ?, phone = ? WHERE id = ? AND role = 'employer'", p.name, p.phone, id);
  run(
    "UPDATE employers SET company = ?, country = ?, industry = ?, website = ?, company_size = ?, about = ? WHERE user_id = ?",
    p.company, p.country, p.industry, p.website, p.company_size, p.about, id
  );
}

export function setEmployerVerified(id: number, verified: boolean) {
  run("UPDATE employers SET verified = ? WHERE user_id = ?", verified ? 1 : 0, id);
}
