"use client";

import { useEffect, useRef, useState } from "react";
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
    <form action={formAction} className="ap-form job-form">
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
      <JobImagePicker current={typeof values.image === "string" ? values.image : null} />
      <Submit pending={pending}>{values.id ? "Save changes" : "Create job"}</Submit>
    </form>
  );
}

/** Optional photo or flyer for a job: shows the current one, a preview of a newly chosen file, and a remove option. */
function JobImagePicker({ current }: { current: string | null }) {
  const [preview, setPreview] = useState<string | null>(null);
  const [remove, setRemove] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  // React clears the form after each submit (the chosen file too), so clear the preview with it.
  useEffect(() => {
    const form = input.current?.form;
    const clear = () => { setPreview(null); setRemove(false); };
    form?.addEventListener("reset", clear);
    return () => form?.removeEventListener("reset", clear);
  }, []);
  const shown = preview ?? (remove ? null : current);

  return (
    <fieldset className="image-picker">
      <legend>Job photo or flyer <small>(optional · JPG, PNG or WebP · up to 5 MB)</small></legend>
      <div className="image-picker-body">
        <div className="image-picker-preview">
          {shown ? <img src={shown} alt="Job image preview" /> : <span>No image</span>}
        </div>
        <div>
          <label>{current ? "Replace with a new image" : "Choose an image"}
            <input
              ref={input} type="file" name="image" accept="image/jpeg,image/png,image/webp"
              onChange={(e) => { const file = e.target.files?.[0]; setPreview(file ? URL.createObjectURL(file) : null); }}
            />
          </label>
          {current && !preview && (
            <label className="check">
              <input type="checkbox" name="remove_image" value="1" checked={remove} onChange={(e) => setRemove(e.target.checked)} />
              Remove the current image
            </label>
          )}
          <p className="muted">Shown at the top of the job card, and in full on the job page.</p>
        </div>
      </div>
    </fieldset>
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
