"use client";

import Link from "next/link";
import { registerEmployer } from "@/actions/auth";
import { saveEmployerProfile, submitVacancy } from "@/actions/employer";
import { Consent, Notice, PasswordFields, Submit, useForm, type Values } from "../shared/form-kit";
import JobFields from "../shared/JobFields";
import EmployerFields from "./EmployerFields";

/* Forms of the employer portal. */

export function EmployerRegisterForm() {
  const { state, formAction, pending, v } = useForm(registerEmployer);
  return (
    <form action={formAction} className="ap-form">
      <Notice state={state} />
      <label>Work email<input name="email" type="email" defaultValue={v("email")} required autoComplete="email" /></label>
      <PasswordFields />
      <p className="form-section">Your company</p>
      <EmployerFields v={v} />
      <Consent />
      <Submit pending={pending} className="btn btn-primary btn-block">Create employer account</Submit>
      <p className="form-alt">Already registered? <Link href="/employer/login">Log in</Link></p>
    </form>
  );
}

export function EmployerProfileForm({ values }: { values: Values }) {
  const { state, formAction, pending, v } = useForm(saveEmployerProfile, values);
  return (
    <form action={formAction} className="ap-form">
      <Notice state={state} />
      <EmployerFields v={v} />
      <Submit pending={pending}>Save company profile</Submit>
    </form>
  );
}

export function VacancyForm() {
  const { state, formAction, pending, v } = useForm(submitVacancy);
  return (
    <form action={formAction} className="ap-form job-form">
      <Notice state={state} />
      <JobFields v={v} />
      <Submit pending={pending}>Submit vacancy for review</Submit>
    </form>
  );
}
