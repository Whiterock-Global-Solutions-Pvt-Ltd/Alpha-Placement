"use client";

import { adminSaveEmployee, adminSaveEmployer, saveJob } from "@/actions/admin";
import { JOB_STATUSES } from "@/lib/constants";
import { Notice, Select, Submit, useForm, type Values } from "../shared/form-kit";
import JobFields from "../shared/JobFields";
import EmployeeFields from "../employee/EmployeeFields";
import EmployerFields from "../employer/EmployerFields";

/* Edit forms of the admin area. They reuse the field groups of the employee and employer forms. */

export function AdminJobForm({ values, employers }: { values: Values; employers: { id: number; company: string }[] }) {
  const { state, formAction, pending, v } = useForm(saveJob, values);
  return (
    <form action={formAction} className="ap-form">
      <Notice state={state} />
      <input type="hidden" name="id" value={v("id")} />
      <div className="form-row">
        <Select label="Status" name="status" options={JOB_STATUSES} value={v("status") || "published"} labels />
        <label>Employer
          <select name="employer_id" defaultValue={v("employer_id")} key={v("employer_id")}>
            <option value="">Alpha Placement (no employer account)</option>
            {employers.map((e) => <option key={e.id} value={e.id}>{e.company}</option>)}
          </select>
        </label>
      </div>
      <JobFields v={v} />
      <Submit pending={pending}>{values.id ? "Save changes" : "Create job"}</Submit>
    </form>
  );
}

export function AdminEmployeeForm({ values }: { values: Values }) {
  const { state, formAction, pending, v } = useForm(adminSaveEmployee, values);
  return (
    <form action={formAction} className="ap-form">
      <Notice state={state} />
      <input type="hidden" name="id" value={v("id")} />
      <EmployeeFields v={v} />
      <Submit pending={pending}>Save details</Submit>
    </form>
  );
}

export function AdminEmployerForm({ values }: { values: Values }) {
  const { state, formAction, pending, v } = useForm(adminSaveEmployer, values);
  return (
    <form action={formAction} className="ap-form">
      <Notice state={state} />
      <input type="hidden" name="id" value={v("id")} />
      <EmployerFields v={v} />
      <Submit pending={pending}>Save details</Submit>
    </form>
  );
}
