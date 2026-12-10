import "server-only";
import { one, run } from "../db";
import type { UserStatus } from "../constants";

/* Accounts shared by every role. Profile details are in employees.ts and employers.ts. */

export function findUserByEmail(email: string) {
  return one<{ id: number; role: string; status: UserStatus; password_hash: string }>(
    "SELECT id, role, status, password_hash FROM users WHERE email = ?", email
  );
}

export function getPasswordHash(id: number) {
  return one<{ password_hash: string }>("SELECT password_hash FROM users WHERE id = ?", id)?.password_hash ?? "";
}

export function setPassword(id: number, hash: string) {
  run("UPDATE users SET password_hash = ? WHERE id = ?", hash, id);
}

export function emailTaken(email: string) {
  return !!one("SELECT 1 FROM users WHERE email = ?", email);
}

/** Admin accounts cannot be suspended or deleted from the admin pages. */
export function setUserStatus(id: number, status: UserStatus) {
  run("UPDATE users SET status = ? WHERE id = ? AND role <> 'admin'", status, id);
}

export function deleteUser(id: number) {
  run("DELETE FROM users WHERE id = ? AND role <> 'admin'", id);
}
