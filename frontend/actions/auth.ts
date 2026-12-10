"use server";

import { redirect } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { createSession, destroySession, getCurrentUser, HOME_PATH } from "@/lib/auth";
import { isEmail, keep, oneOf, passwordProblem, text, type FormState } from "@/lib/form";
import { ROLES } from "@/lib/constants";
import { readEmployee, readEmployer } from "@/lib/validation";

/* Sign up, log in, log out and change password, for every role. Django checks everything again. */

type Session = { token: string };
const str = (fd: FormData, name: string) => (typeof fd.get(name) === "string" ? (fd.get(name) as string) : "");

/** Checks shared by both sign-up forms (quick feedback before calling the API). */
function readCredentials(fd: FormData): { error: string } | { email: string; password: string } {
  const email = text(fd, "email", 160).toLowerCase();
  const password = str(fd, "password");
  if (!isEmail(email)) return { error: "Please enter a valid email address." };
  const weak = passwordProblem(password);
  if (weak) return { error: weak };
  if (password !== str(fd, "confirm")) return { error: "The two passwords do not match." };
  if (!fd.get("consent")) return { error: "Please accept the privacy notice to continue." };
  return { email, password };
}

async function register(kind: "employee" | "employer", fd: FormData, profile: object): Promise<FormState> {
  const creds = readCredentials(fd);
  if ("error" in creds) return { error: creds.error, fields: keep(fd) };
  try {
    const { token } = await api<Session>(`/auth/register/${kind}/`, { method: "POST", body: { ...creds, ...profile } });
    await createSession(token);
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message, fields: keep(fd) };
    throw e;
  }
  redirect(`/${kind}?welcome=1`);
}

export async function registerEmployee(_: FormState, fd: FormData): Promise<FormState> {
  const profile = readEmployee(fd);
  if (typeof profile === "string") return { error: profile, fields: keep(fd) };
  return register("employee", fd, profile);
}

export async function registerEmployer(_: FormState, fd: FormData): Promise<FormState> {
  const profile = readEmployer(fd);
  if (typeof profile === "string") return { error: profile, fields: keep(fd) };
  return register("employer", fd, profile);
}

/** Log in to one portal. The form says which portal ("role"); the account must have that role. */
export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const role = oneOf(fd, "role", ROLES);
  const email = text(fd, "email", 160).toLowerCase();
  try {
    const { token } = await api<Session>("/auth/login/", { method: "POST", body: { email, password: str(fd, "password"), role } });
    await createSession(token);
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message, fields: { email } };
    throw e;
  }
  redirect(HOME_PATH[role]);
}

/** First admin account. Django allows this only while no admin exists, so it works once. */
export async function setupAdmin(_: FormState, fd: FormData): Promise<FormState> {
  const name = text(fd, "name", 120);
  const email = text(fd, "email", 160).toLowerCase();
  const password = str(fd, "password");
  const fields = { name, email };
  if (!name) return { error: "Please enter your name.", fields };
  if (!isEmail(email)) return { error: "Please enter a valid email address.", fields };
  const weak = passwordProblem(password);
  if (weak) return { error: weak, fields };
  if (password !== str(fd, "confirm")) return { error: "The two passwords do not match.", fields };
  try {
    const { token } = await api<Session>("/auth/admin-setup/", {
      method: "POST", body: { name, email, password, key: str(fd, "key") },
    });
    await createSession(token);
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message, fields };
    throw e;
  }
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/portal");
}

export async function changePassword(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/portal");
  const next = str(fd, "password");
  const weak = passwordProblem(next);
  if (weak) return { error: weak };
  if (next !== str(fd, "confirm")) return { error: "The two new passwords do not match." };
  try {
    const { detail } = await api<{ detail: string }>("/auth/password/", { method: "POST", body: { current: str(fd, "current"), password: next } });
    return { ok: detail };
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message };
    throw e;
  }
}
