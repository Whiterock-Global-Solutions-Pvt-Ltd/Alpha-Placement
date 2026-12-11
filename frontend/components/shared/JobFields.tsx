"use client";

import { CONTRACTS } from "@/lib/constants";
import { INDUSTRY_NAMES } from "@/data/industries";
import { JOB_COUNTRIES, JOB_COUNTRY_GROUPS } from "@/data/job-countries";
import { CURRENCIES, SALARY_PERIODS } from "@/data/currencies";
import { Select, type V } from "./form-kit";

/* Job fields, shared by the employer's "Post a vacancy" form and the admin job editor.
   One 4-column grid (.job-grid) so the whole form fits on one screen; 2 columns on tablets, 1 on phones. */
export default function JobFields({ v }: { v: V }) {
  return (
    <div className="job-grid">
      <label className="span-2">Job title<input name="title" defaultValue={v("title")} required placeholder="e.g. Registered Nurse" /></label>
      <Select label="Industry" name="industry" options={INDUSTRY_NAMES} value={v("industry")} />
      <label>Country
        <select name="country" defaultValue={v("country")} key={v("country")} required>
          <option value="">Choose a country…</option>
          {/* A job saved earlier with a country not in the list keeps it. */}
          {v("country") && !JOB_COUNTRIES.includes(v("country")) && <option value={v("country")}>{v("country")}</option>}
          {JOB_COUNTRY_GROUPS.map((g) => (
            <optgroup key={g.region} label={g.region}>
              {g.countries.map((c) => <option key={c} value={c}>{c}</option>)}
            </optgroup>
          ))}
        </select>
      </label>

      <label>City or region<input name="location" defaultValue={v("location")} placeholder="e.g. Bavaria" /></label>
      <label>Positions<input name="headcount" type="number" min={1} max={1000} defaultValue={v("headcount") || "1"} /></label>
      <label>Min. experience <small>(years)</small><input name="min_experience" type="number" min={0} max={40} defaultValue={v("min_experience")} placeholder="Any" /></label>
      <Select label="Contract" name="contract" options={CONTRACTS} value={v("contract")} />

      {/* Currency, amount, period. New jobs start on EUR per year. A job saved before these fields existed
          has the symbol and period in its salary text, so for it they start blank. */}
      <label>Salary currency
        <select name="salary_currency" defaultValue={v("salary_currency") || (v("salary") ? "" : "EUR")} key={v("salary_currency")}>
          <option value="">Choose…</option>
          {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} – {c.name}</option>)}
        </select>
      </label>
      <label>Salary<input name="salary" defaultValue={v("salary")} placeholder="e.g. 42,000 – 58,000" /></label>
      <label>Paid
        <select name="salary_period" defaultValue={v("salary_period") || (v("salary") ? "" : "per year")} key={v("salary_period")}>
          <option value="">Choose…</option>
          {SALARY_PERIODS.map((p) => <option key={p} value={p}>{p[0].toUpperCase() + p.slice(1)}</option>)}
        </select>
      </label>
      <label>Visa route<input name="route" defaultValue={v("route")} placeholder="e.g. EU Blue Card" /></label>

      <label className="span-2">Description<textarea name="description" rows={4} defaultValue={v("description")} required minLength={20} placeholder="The role, the employer and what the job involves" /></label>
      <label className="span-2">Requirements <small>(one per line)</small><textarea name="requirements" rows={4} defaultValue={v("requirements")} placeholder={"Recognised qualification\nGerman B1"} /></label>
    </div>
  );
}
