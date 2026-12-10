import "server-only";
import { all, like, one, run } from "../db";
import type { UserStatus } from "../constants";

export type Employee = {
  id: number; name: string; email: string; phone: string; status: UserStatus; created_at: string; last_login_at: string | null;
  current_country: string; occupation: string; industry: string; experience_years: number;
  qualification: string; languages: string; preferred_country: string; about: string;
  applications: number;
};

export type EmployeeInput = Pick<Employee, "name" | "phone" | "current_country" | "occupation" | "industry" | "experience_years" | "qualification" | "languages" | "preferred_country" | "about">;

const SELECT = `
  SELECT u.id, u.name, u.email, u.phone, u.status, u.created_at, u.last_login_at,
    p.current_country, p.occupation, p.industry, p.experience_years, p.qualification, p.languages, p.preferred_country, p.about,
    (SELECT COUNT(*) FROM applications a WHERE a.employee_id = u.id) AS applications
  FROM users u JOIN employees p ON p.user_id = u.id`;

export function listEmployees(f: { q?: string; industry?: string; status?: string } = {}) {
  const where = ["u.role = 'employee'"];
  const args: string[] = [];
  if (f.q) {
    where.push("(u.name LIKE ? ESCAPE '\\' OR u.email LIKE ? ESCAPE '\\' OR u.phone LIKE ? ESCAPE '\\' OR p.occupation LIKE ? ESCAPE '\\')");
    args.push(like(f.q), like(f.q), like(f.q), like(f.q));
  }
  if (f.industry) { where.push("p.industry = ?"); args.push(f.industry); }
  if (f.status) { where.push("u.status = ?"); args.push(f.status); }
  return all<Employee>(`${SELECT} WHERE ${where.join(" AND ")} ORDER BY u.created_at DESC, u.id DESC`, ...args);
}

export function getEmployee(id: number) {
  return one<Employee>(`${SELECT} WHERE u.id = ? AND u.role = 'employee'`, id);
}

/** Call inside transaction(): writes the account and the profile. */
export function createEmployee(email: string, passwordHash: string, p: EmployeeInput) {
  const id = Number(run("INSERT INTO users (role, name, email, phone, password_hash) VALUES ('employee', ?, ?, ?, ?)", p.name, email, p.phone, passwordHash).lastInsertRowid);
  run(
    `INSERT INTO employees (user_id, current_country, occupation, industry, experience_years, qualification, languages, preferred_country, about)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    id, p.current_country, p.occupation, p.industry, p.experience_years, p.qualification, p.languages, p.preferred_country, p.about
  );
  return id;
}

export function updateEmployee(id: number, p: EmployeeInput) {
  run("UPDATE users SET name = ?, phone = ? WHERE id = ? AND role = 'employee'", p.name, p.phone, id);
  run(
    `UPDATE employees SET current_country = ?, occupation = ?, industry = ?, experience_years = ?, qualification = ?,
       languages = ?, preferred_country = ?, about = ? WHERE user_id = ?`,
    p.current_country, p.occupation, p.industry, p.experience_years, p.qualification, p.languages, p.preferred_country, p.about, id
  );
}
