"use server";

import { redirect } from "next/navigation";
import {
  clearFailures, createSession, destroySession, getCurrentUser, HOME_PATH, isThrottled, recordFailure,
} from "@/lib/auth";
import { transaction } from "@/lib/db";
import { createEmployee } from "@/lib/data/employees";
import { createEmployer } from "@/lib/data/employers";
import { emailTaken, findUserByEmail, getPasswordHash, setPassword } from "@/lib/data/users";
import { isEmail, keep, oneOf, passwordProblem, text, type FormState } from "@/lib/form";
import { ROLES } from "@/lib/constants";
import { DUMMY_HASH, hashPassword, verifyPassword } from "@/lib/password";
import { readEmployee, readEmployer } from "@/lib/validation";

/* Sign up, log in, log out and change password, for every role. */

const TAKEN = "An account with this email already exists. Please log in instead.";
const str = (fd: FormData, name: string) => (typeof fd.get(name) === "string" ? (fd.get(name) as string) : "");

/** Checks shared by both sign-up forms. */
function readCredentials(fd: FormData): { error: string } | { email: string; hash: string } {
  const email = text(fd, "email", 160).toLowerCase();
  const password = str(fd, "password");
  if (!isEmail(email)) return { error: "Please enter a valid email address." };
  const weak = passwordProblem(password);
  if (weak) return { error: weak };
  if (password !== str(fd, "confirm")) return { error: "The two passwords do not match." };
  if (!fd.get("consent")) return { error: "Please accept the privacy notice to continue." };
  if (emailTaken(email)) return { error: TAKEN };
  return { email, hash: hashPassword(password) };
}

/** Insert the account; null if the same email was registered a moment earlier. */
function createAccount(insert: () => number) {
  try {
    return transaction(insert);
  } catch (e) {
    if (String(e).includes("UNIQUE")) return null;
    throw e;
  }
}

export async function registerEmployee(_: FormState, fd: FormData): Promise<FormState> {
  const creds = readCredentials(fd);
  if ("error" in creds) return { error: creds.error, fields: keep(fd) };
  const profile = readEmployee(fd);
  if (typeof profile === "string") return { error: profile, fields: keep(fd) };

  const id = createAccount(() => createEmployee(creds.email, creds.hash, profile));
  if (!id) return { error: TAKEN, fields: keep(fd) };
  await createSession(id);
  redirect("/employee?welcome=1");
}

export async function registerEmployer(_: FormState, fd: FormData): Promise<FormState> {
  const creds = readCredentials(fd);
  if ("error" in creds) return { error: creds.error, fields: keep(fd) };
  const profile = readEmployer(fd);
  if (typeof profile === "string") return { error: profile, fields: keep(fd) };

  const id = createAccount(() => createEmployer(creds.email, creds.hash, profile));
  if (!id) return { error: TAKEN, fields: keep(fd) };
  await createSession(id);
  redirect("/employer?welcome=1");
}

/** Log in to one portal. The form says which portal ("role"); the account must have that role. */
export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const role = oneOf(fd, "role", ROLES);
  const email = text(fd, "email", 160).toLowerCase();
  const fields = { email };
  if (isThrottled(email)) return { error: "Too many attempts. Please wait 15 minutes and try again.", fields };

  const user = email ? findUserByEmail(email) : undefined;
  const passwordOk = verifyPassword(str(fd, "password"), user?.password_hash ?? DUMMY_HASH);
  if (!user || !passwordOk || user.role !== role) {
    recordFailure(email);
    return { error: "Email or password is incorrect.", fields };
  }
  if (user.status !== "active") return { error: "This account is suspended. Please contact us.", fields };

  clearFailures(email);
  await createSession(user.id);
  redirect(HOME_PATH[role]);
}

export async function logout() {
  await destroySession();
  redirect("/portal");
}

export async function changePassword(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/portal");
  const hash = getPasswordHash(user.id);
  // Accounts created with Google have no password yet: they can set one without the current one.
  if (hash && !verifyPassword(str(fd, "current"), hash)) return { error: "Your current password is incorrect." };
  const next = str(fd, "password");
  const weak = passwordProblem(next);
  if (weak) return { error: weak };
  if (next !== str(fd, "confirm")) return { error: "The two new passwords do not match." };
  setPassword(user.id, hashPassword(next));
  return { ok: hash ? "Password changed." : "Password set. You can now also log in with your email." };
}
