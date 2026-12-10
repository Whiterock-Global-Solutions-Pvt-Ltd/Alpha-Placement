import "server-only";
import { cache } from "react";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { one, run } from "./db";
import type { Role } from "./constants";

/* =====================================================================
   SESSIONS
   The browser keeps a random token in an httpOnly cookie; the database
   keeps only its SHA-256 hash. Every protected page AND every server
   action calls requireUser(role): never rely on the layout alone.
   ===================================================================== */

export type { Role };
export type SessionUser = { id: number; role: Role; name: string; email: string };

const COOKIE = "ap_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

export const LOGIN_PATH: Record<Role, string> = { admin: "/admin/login", employee: "/employee/login", employer: "/employer/login" };
export const HOME_PATH: Record<Role, string> = { admin: "/admin", employee: "/employee", employer: "/employer" };

export async function createSession(userId: number) {
  const token = randomBytes(32).toString("base64url");
  run("DELETE FROM sessions WHERE expires_at < ?", Date.now());
  run("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)", sha256(token), userId, Date.now() + MAX_AGE * 1000);
  run("UPDATE users SET last_login_at = datetime('now') WHERE id = ?", userId);

  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (token) run("DELETE FROM sessions WHERE token_hash = ?", sha256(token));
  store.delete(COOKIE);
}

/** End every session of a user, e.g. when an admin suspends the account. */
export function destroyUserSessions(userId: number) {
  run("DELETE FROM sessions WHERE user_id = ?", userId);
}

/** The logged-in user, or null. Cached for the length of one request. */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  return one<SessionUser>(
    `SELECT u.id, u.role, u.name, u.email FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > ? AND u.status = 'active'`,
    sha256(token), Date.now()
  ) ?? null;
});

/** The logged-in user with this role; anyone else is sent to that role's login page. */
export async function requireUser(role: Role): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user || user.role !== role) redirect(LOGIN_PATH[role]);
  return user;
}

/* ----- Login throttling: 5 failed attempts per email per 15 minutes (per server process). ----- */
const WINDOW = 15 * 60 * 1000;
const LIMIT = 5;
const failures = new Map<string, { count: number; first: number }>();

export function isThrottled(email: string) {
  const f = failures.get(email);
  if (f && Date.now() - f.first > WINDOW) failures.delete(email);
  return !!f && Date.now() - f.first <= WINDOW && f.count >= LIMIT;
}

export function recordFailure(email: string) {
  const f = failures.get(email);
  if (!f || Date.now() - f.first > WINDOW) failures.set(email, { count: 1, first: Date.now() });
  else f.count++;
}

export function clearFailures(email: string) {
  failures.delete(email);
}
