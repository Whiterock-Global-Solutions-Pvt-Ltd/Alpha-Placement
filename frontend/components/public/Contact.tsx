"use client";

import { useActionState, useState } from "react";
import { sendEnquiry } from "@/actions/public";
import { DESTINATION_NAMES, INDUSTRY_NAMES } from "@/data/industries";

/* FAQ and the contact form. The form is saved to the database; the team reads it under Admin → Enquiries. */

const FAQS = [
  ["Can you guarantee my visa?", "No. Visa decisions are made only by the embassy or immigration authority. Anyone who guarantees a visa is not being honest with you. We give realistic advice and make your application as complete and accurate as possible."],
  ["Do I need an agent to apply to the German Embassy?", "No. The German Embassy in Colombo states that visa agents are not affiliated with it and that applicants can apply directly. We offer independent consultancy support for people who want expert guidance on routes, eligibility and documentation."],
  ["Does a shortage occupation mean I will get a job?", "No. A shortage label is not a job offer or a visa. You still need to meet the exact route, qualification, language, job and salary conditions."],
  ["How long does the process take?", "For Germany, the embassy says long-stay visa decisions generally take around three months after your appointment. Preparation (recognition, language and job offer) can take longer, so start early."],
  ["Do I need an account to apply for a job?", "Yes. Register for a free employee account to see current vacancies, apply and follow your applications. Employers register separately to post vacancies."],
];

export function Faq() {
  return (
    <section className="section section-tint" id="faq">
      <div className="container narrow">
        <div className="section-head">
          <p className="eyebrow">FAQ</p>
          <h2>Frequently asked questions</h2>
        </div>
        {FAQS.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

type Audience = "employee" | "employer";

export function Contact() {
  const [audience, setAudience] = useState<Audience>("employee");
  const [state, formAction, pending] = useActionState(sendEnquiry, undefined);
  const isEmployer = audience === "employer";

  return (
    <section className="section" id="contact">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">Contact Us</p>
          <h2>{isEmployer ? "Hire skilled candidates with us" : "Book your free consultation"}</h2>
          <p>
            {isEmployer
              ? "Tell us about the roles you need to fill and we will come back to you with screened, qualified candidates and a clear recruitment plan."
              : "Tell us a little about yourself and we will get back to you with honest advice about your options."}
          </p>
          <ul className="contact-info">
            {/* TODO: replace placeholders with real contact details */}
            <li><b>Main office:</b> [Office address], United Kingdom</li>
            <li><b>Corporate office:</b> [Office address], Sri Lanka</li>
            <li><b>Phone / WhatsApp:</b> [+94 XX XXX XXXX]</li>
            <li><b>Email:</b> [info@yourdomain.com]</li>
            <li><b>Hours:</b> [Mon–Fri 9:00–17:00, Sat 9:00–13:00]</li>
          </ul>
        </div>
        <form className="contact-form" action={formAction}>
          <div className="audience-switch" role="radiogroup" aria-label="I am">
            <label className={isEmployer ? "" : "on"}>
              <input type="radio" name="audience" value="employee" checked={!isEmployer} onChange={() => setAudience("employee")} />
              <b>I&apos;m an employee</b>
              <small>Looking to work abroad</small>
            </label>
            <label className={isEmployer ? "on" : ""}>
              <input type="radio" name="audience" value="employer" checked={isEmployer} onChange={() => setAudience("employer")} />
              <b>I&apos;m an employer</b>
              <small>Looking to hire skilled staff</small>
            </label>
          </div>

          {/* Hidden from people; bots that fill it in are ignored. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp-field" aria-hidden="true" />

          {isEmployer ? (
            <>
              <div className="form-row">
                <label>Company name<input type="text" name="company" required /></label>
                <label>Contact person<input type="text" name="name" required /></label>
              </div>
              <div className="form-row">
                <label>Work email<input type="email" name="email" required /></label>
                <label>Phone<input type="tel" name="phone" required /></label>
              </div>
              <div className="form-row">
                <label>Hiring in
                  <select name="country" defaultValue="Germany">
                    {DESTINATION_NAMES.map((d) => <option key={d}>{d}</option>)}
                    <option>Other</option>
                  </select>
                </label>
                <label>Candidates needed
                  <select name="headcount" defaultValue="1–5">
                    <option>1–5</option><option>6–20</option><option>21–50</option><option>50+</option>
                  </select>
                </label>
              </div>
              <label>Industry
                <select name="sector" defaultValue={INDUSTRY_NAMES[0]}>
                  {INDUSTRY_NAMES.map((n) => <option key={n}>{n}</option>)}
                  <option>Other</option>
                </select>
              </label>
              <label>Roles and requirements
                <textarea name="message" rows={4} placeholder="Job titles, qualifications, language level, start date" />
              </label>
              <button type="submit" className="btn btn-primary btn-block" disabled={pending}>{pending ? "Sending…" : "Send Hiring Request"}</button>
            </>
          ) : (
            <>
              <div className="form-row">
                <label>Full name<input type="text" name="name" required /></label>
                <label>Phone / WhatsApp<input type="tel" name="phone" required /></label>
              </div>
              <label>Email<input type="email" name="email" /></label>
              <div className="form-row">
                <label>I am interested in
                  <select name="interest" defaultValue="Skilled worker visa">
                    <option>Skilled worker visa</option>
                    <option>Job placement</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>Destination
                  <select name="country" defaultValue="Germany">
                    {DESTINATION_NAMES.map((d) => <option key={d}>{d}</option>)}
                    <option>Not sure yet</option>
                  </select>
                </label>
              </div>
              <label>Message
                <textarea name="message" rows={4} placeholder="Your qualifications, experience and goals" />
              </label>
              <button type="submit" className="btn btn-primary btn-block" disabled={pending}>{pending ? "Sending…" : "Send Enquiry"}</button>
            </>
          )}
          <p className={`form-note${state?.error ? " form-note-error" : ""}`} role="status" aria-live="polite">{state?.error ?? state?.ok}</p>
        </form>
      </div>
    </section>
  );
}
