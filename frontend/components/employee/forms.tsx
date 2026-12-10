"use client";

import Link from "next/link";
import { registerEmployee } from "@/actions/auth";
import { applyForJob, saveEmployeeProfile } from "@/actions/employee";
import { Consent, Notice, PasswordFields, Submit, useForm, type Values } from "../shared/form-kit";
import EmployeeFields from "./EmployeeFields";

/* Forms of the employee portal. */

export function EmployeeRegisterForm() {
  const { state, formAction, pending, v } = useForm(registerEmployee);
  return (
    <form action={formAction} className="ap-form">
      <Notice state={state} />
      <label>Email<input name="email" type="email" defaultValue={v("email")} required autoComplete="email" /></label>
      <PasswordFields />
      <p className="form-section">Your profile</p>
      <EmployeeFields v={v} />
      <Consent />
      <Submit pending={pending} className="btn btn-primary btn-block">Create my account</Submit>
      <p className="form-alt">Already registered? <Link href="/employee/login">Log in</Link></p>
    </form>
  );
}

export function EmployeeProfileForm({ values }: { values: Values }) {
  const { state, formAction, pending, v } = useForm(saveEmployeeProfile, values);
  return (
    <form action={formAction} className="ap-form">
      <Notice state={state} />
      <EmployeeFields v={v} />
      <Submit pending={pending}>Save profile</Submit>
    </form>
  );
}

export function ApplyForm({ jobId }: { jobId: number }) {
  const { state, formAction, pending } = useForm(applyForJob);
  if (state?.ok) return <Notice state={state} />;
  return (
    <form action={formAction} className="ap-form">
      <Notice state={state} />
      <input type="hidden" name="jobId" value={jobId} />
      <label>Note to our team <small>(optional)</small>
        <textarea name="note" rows={4} placeholder="Why this job suits you, your availability, recognition status…" />
      </label>
      <Submit pending={pending} className="btn btn-primary btn-block">Apply for this job</Submit>
      <p className="form-alt">Your profile is shared with our team only. We check your fit before any employer sees it.</p>
    </form>
  );
}
