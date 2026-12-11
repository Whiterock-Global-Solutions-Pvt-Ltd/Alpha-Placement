"use client";

import { COMPANY_SIZES } from "@/lib/constants";
import { INDUSTRY_NAMES } from "@/data/industries";
import { JOB_COUNTRIES } from "@/data/job-countries";
import { Select, type V } from "../shared/form-kit";

/* Company fields, shared by employer sign-up, "Company profile" and the admin employer editor. */
export default function EmployerFields({ v }: { v: V }) {
  return (
    <>
      <div className="form-row">
        <label>Company name<input name="company" defaultValue={v("company")} required autoComplete="organization" /></label>
        <label>Contact person<input name="name" defaultValue={v("name")} required autoComplete="name" /></label>
      </div>
      <div className="form-row">
        <label>Phone<input name="phone" type="tel" defaultValue={v("phone")} required autoComplete="tel" /></label>
        <label>Website<input name="website" defaultValue={v("website")} placeholder="www.example.com" autoComplete="url" /></label>
      </div>
      <div className="form-row">
        <label>Hiring in (country)<input name="country" defaultValue={v("country")} required placeholder="e.g. Germany" list="employer-countries" /></label>
        <Select label="Industry" name="industry" options={INDUSTRY_NAMES} value={v("industry")} />
      </div>
      <datalist id="employer-countries">{JOB_COUNTRIES.map((d) => <option key={d} value={d} />)}</datalist>
      <Select label="Company size (employees)" name="company_size" options={COMPANY_SIZES} value={v("company_size")} />
      <label>About the company<textarea name="about" rows={4} defaultValue={v("about")} placeholder="What you do, where you are based, the roles you hire for" /></label>
    </>
  );
}
