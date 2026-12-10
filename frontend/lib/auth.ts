import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api, ApiError, SESSION_COOKIE } from "./api";
import type { Role } from "./constants";

/* =====================================================================
   SESSIONS
   Django issues a random session token at log-in (valid 7 days) and
   stores only its hash. We keep the token in an httpOnly cookie and send
   it with every API call. Every protected page AND every server action
   calls requireUser(role): never rely on the layout alone. Django checks
   the role again on every request.
   ===================================================================== */

export type { Role };
export type SessionUser = { id: number; role: Role; name: string; email: string; has_password: boolean; unread_messages: number };

const MAX_AGE = 60 * 60 * 24 * 7; // 7 days, same as the backend

export const LOGIN_PATH: Record<Role, string> = { admin: "/admin/login", employee: "/employee/login", employer: "/employer/login" };
export const HOME_PATH: Record<Role, string> = { admin: "/admin", employee: "/employee", employer: "/employer" };

/** Keep the token Django returned after log-in or sign-up. */
export async function createSession(token: string) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  const store = await cookies();
  if (store.get(SESSION_COOKIE)) {
    await api("/auth/logout/", { method: "POST" }).catch(() => undefined);
  }
  store.delete(SESSION_COOKIE);
}

/** The logged-in user, or null. Cached for the length of one request. */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  if (!(await cookies()).get(SESSION_COOKIE)) return null;
  try {
    return await api<SessionUser>("/auth/me/");
  } catch (e) {
    if (e instanceof ApiError && (e.status === 401 || e.status === 403)) return null;
    throw e;
  }
});

/** The logged-in user with this role; anyone else is sent to that role's login page. */
export async function requireUser(role: Role): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user || user.role !== role) redirect(LOGIN_PATH[role]);
  return user;
}

/** The logged-in employee or employer (pages shared by both portals). */
export async function requirePortalUser(): Promise<SessionUser & { role: "employee" | "employer" }> {
  const user = await getCurrentUser();
  if (!user || user.role === "admin") redirect("/portal");
  return user as SessionUser & { role: "employee" | "employer" };
}
