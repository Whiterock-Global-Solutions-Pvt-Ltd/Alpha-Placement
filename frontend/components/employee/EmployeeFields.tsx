"use client";

import { DESTINATION_NAMES, INDUSTRY_NAMES } from "@/data/industries";
import { Select, type V } from "../shared/form-kit";

/* Employee profile fields, shared by sign-up, "My profile" and the admin employee editor. */
export default function EmployeeFields({ v }: { v: V }) {
  return (
    <>
      <div className="form-row">
        <label>Full name<input name="name" defaultValue={v("name")} required autoComplete="name" /></label>
        <label>Phone / WhatsApp<input name="phone" type="tel" defaultValue={v("phone")} required autoComplete="tel" /></label>
      </div>
      <div className="form-row">
        <label>Occupation<input name="occupation" defaultValue={v("occupation")} required placeholder="e.g. Registered nurse" /></label>
        <Select label="Industry" name="industry" options={INDUSTRY_NAMES} value={v("industry")} />
      </div>
      <div className="form-row">
        <label>Years of experience<input name="experience_years" type="number" min={0} max={60} defaultValue={v("experience_years") || "0"} /></label>
        <label>Highest qualification<input name="qualification" defaultValue={v("qualification")} placeholder="e.g. BSc Nursing" /></label>
      </div>
      <div className="form-row">
        <label>Country you live in<input name="current_country" defaultValue={v("current_country")} placeholder="e.g. Sri Lanka" autoComplete="country-name" /></label>
        <Select label="Preferred destination" name="preferred_country" options={[...DESTINATION_NAMES, "Not sure yet"]} value={v("preferred_country")} blank="Choose…" />
      </div>
      <label>Languages and level<input name="languages" defaultValue={v("languages")} placeholder="e.g. English B2, German A2" /></label>
      <label>About you<textarea name="about" rows={4} defaultValue={v("about")} placeholder="Your experience, certificates and goals" /></label>
    </>
  );
}
