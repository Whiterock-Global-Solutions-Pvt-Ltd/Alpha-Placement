"use client";

import { useActionState, useState } from "react";
import Icon from "./Icon";
import { changePassword, login, setupAdmin } from "@/actions/auth";
import { STATUS_LABEL, type Role } from "@/lib/constants";
import type { FormState } from "@/lib/form";

/* =====================================================================
   FORM KIT
   Building blocks for every form in the portals and the admin area.
   Each form posts to a server action (actions/*.ts), which checks and
   saves the data. After an error, the typed values are shown again.
   ===================================================================== */

export type Values = Record<string, string | number | boolean | null | undefined>;
export type V = (name: string) => string;
type Action = (state: FormState, fd: FormData) => Promise<FormState>;

/** Connect a form to a server action. v(name) gives a field's starting value. */
export function useForm(action: Action, values: Values = {}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const v: V = (name) => String(state?.fields?.[name] ?? values[name] ?? "");
  return { state, formAction, pending, v };
}

export function Notice({ state }: { state: FormState }) {
  if (state?.error) return <p className="notice notice-error" role="alert">{state.error}</p>;
  if (state?.ok) return <p className="notice notice-ok" role="status">{state.ok}</p>;
  return null;
}

export function Submit({ pending, children, className = "btn btn-primary" }: { pending: boolean; children: React.ReactNode; className?: string }) {
  return <button type="submit" className={className} disabled={pending}>{pending ? "Please wait…" : children}</button>;
}

/** A password box with an eye button to show or hide what was typed. */
export function PasswordInput(props: Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">) {
  const [show, setShow] = useState(false);
  return (
    <span className="pw-field">
      <input {...props} type={show ? "text" : "password"} />
      <button type="button" className="pw-toggle" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} title={show ? "Hide password" : "Show password"}>
        <Icon name={show ? "eye-off" : "eye"} />
      </button>
    </span>
  );
}

/** A labelled drop-down. key={value} makes it show a new starting value after an error. */
export function Select({ label, name, options, value, blank, labels }: {
  label: string; name: string; options: readonly string[]; value: string; blank?: string; labels?: boolean;
}) {
  return (
    <label>{label}
      <select name={name} defaultValue={value || (blank === undefined ? options[0] : "")} key={value}>
        {blank !== undefined && <option value="">{blank}</option>}
        {options.map((o) => <option key={o} value={o}>{labels ? STATUS_LABEL[o] ?? o : o}</option>)}
      </select>
    </label>
  );
}

export function PasswordFields() {
  return (
    <div className="form-row">
      <label>Password<PasswordInput name="password" required minLength={8} autoComplete="new-password" /></label>
      <label>Confirm password<PasswordInput name="confirm" required minLength={8} autoComplete="new-password" /></label>
    </div>
  );
}

export function Consent() {
  return (
    <label className="check">
      <input type="checkbox" name="consent" value="1" required />
      <span>I agree that Alpha Placement may store my details to provide recruitment and visa advice, and may contact me about it.</span>
    </label>
  );
}

export function LoginForm({ role }: { role: Role }) {
  const { state, formAction, pending, v } = useForm(login);
  return (
    <form action={formAction} className="ap-form">
      <Notice state={state} />
      <input type="hidden" name="role" value={role} />
      <label>Email<input name="email" type="email" defaultValue={v("email")} key={v("email")} required autoComplete="email" autoFocus /></label>
      <label>Password<PasswordInput name="password" required autoComplete="current-password" /></label>
      <Submit pending={pending} className="btn btn-primary btn-block">Log in</Submit>
    </form>
  );
}

/** Shown on the admin log-in page only while no admin account exists. */
export function AdminSetupForm({ keyRequired }: { keyRequired: boolean }) {
  const { state, formAction, pending, v } = useForm(setupAdmin);
  return (
    <form action={formAction} className="ap-form">
      <Notice state={state} />
      <label>Your name<input name="name" defaultValue={v("name")} key={`n${v("name")}`} required maxLength={120} autoComplete="name" autoFocus /></label>
      <label>Email<input name="email" type="email" defaultValue={v("email")} key={`e${v("email")}`} required autoComplete="email" /></label>
      <PasswordFields />
      {keyRequired && <label>Setup key<PasswordInput name="key" required autoComplete="off" /></label>}
      <Submit pending={pending} className="btn btn-primary btn-block">Create admin account</Submit>
    </form>
  );
}

/** Change the password. hasPassword=false (accounts created with Google) sets a first password instead. */
export function PasswordForm({ hasPassword = true }: { hasPassword?: boolean }) {
  const { state, formAction, pending } = useForm(changePassword);
  return (
    <form action={formAction} className="ap-form">
      <Notice state={state} />
      {/* Current, new and confirm side by side in one row (they stack on phones). */}
      <div className={hasPassword ? "form-row form-row-3" : "form-row"}>
        {hasPassword && <label>Current password<PasswordInput name="current" required autoComplete="current-password" /></label>}
        <label>New password<PasswordInput name="password" required minLength={8} autoComplete="new-password" /></label>
        <label>Confirm new password<PasswordInput name="confirm" required minLength={8} autoComplete="new-password" /></label>
      </div>
      <Submit pending={pending} className="btn btn-ghost">{hasPassword ? "Change password" : "Set password"}</Submit>
    </form>
  );
}
