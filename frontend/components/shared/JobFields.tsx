"use client";

import { CONTRACTS } from "@/lib/constants";
import { DESTINATION_NAMES, INDUSTRY_NAMES } from "@/data/industries";
import { Select, type V } from "./form-kit";

/* Job fields, shared by the employer's "Post a vacancy" form and the admin job editor. */
export default function JobFields({ v }: { v: V }) {
  return (
    <>
      <label>Job title<input name="title" defaultValue={v("title")} required placeholder="e.g. Registered Nurse" /></label>
      <div className="form-row">
        <Select label="Industry" name="industry" options={INDUSTRY_NAMES} value={v("industry")} />
        <label>Country<input name="country" defaultValue={v("country")} required list="job-countries" placeholder="e.g. Germany" /></label>
      </div>
      <datalist id="job-countries">{DESTINATION_NAMES.map((d) => <option key={d} value={d} />)}</datalist>
      <div className="form-row form-row-3">
        <label>City or region<input name="location" defaultValue={v("location")} placeholder="e.g. Bavaria, Germany" /></label>
        <label>Number of positions<input name="headcount" type="number" min={1} max={1000} defaultValue={v("headcount") || "1"} /></label>
        <label>Minimum experience <small>(years)</small><input name="min_experience" type="number" min={0} max={40} defaultValue={v("min_experience")} placeholder="Any" /></label>
      </div>
      <div className="form-row">
        <Select label="Contract" name="contract" options={CONTRACTS} value={v("contract")} />
        <label>Salary<input name="salary" defaultValue={v("salary")} placeholder="e.g. €42,000 – €58,000 per year" /></label>
      </div>
      <label>Visa route<input name="route" defaultValue={v("route")} placeholder="e.g. Skilled Worker Visa, EU Blue Card" /></label>
      <label>Description<textarea name="description" rows={5} defaultValue={v("description")} required minLength={20} placeholder="The role, the employer and what the job involves" /></label>
      <label>Requirements <small>(one per line)</small><textarea name="requirements" rows={4} defaultValue={v("requirements")} placeholder={"Recognised qualification\nGerman B1"} /></label>
    </>
  );
}
