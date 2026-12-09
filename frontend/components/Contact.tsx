"use client";

import { useEffect, useRef, useState } from "react";
import { chooseAudience, onChooseAudience, onEnquire, type Audience } from "./events";

const FAQS = [
  ["Can you guarantee my visa?", "No. Visa decisions are made only by the embassy or immigration authority. Anyone who guarantees a visa is not being honest with you. We give realistic advice and make your application as complete and accurate as possible."],
  ["Do I need an agent to apply to the German Embassy?", "No. The German Embassy in Colombo states that visa agents are not affiliated with it and that applicants can apply directly. We offer independent consultancy support for people who want expert guidance on routes, eligibility and documentation."],
  ["Are my A/L results enough to study in Germany?", "Usually not on their own. Depending on your subject stream, grades and any university credits, you may qualify for direct admission or need to complete a Studienkolleg first. We check this through Anabin and the university's rules."],
  ["Does a shortage occupation mean I will get a job?", "No. A shortage label is not a job offer or a visa. You still need to meet the exact route, qualification, language, job and salary conditions."],
  ["How long does the process take?", "For Germany, the embassy says long-stay visa decisions generally take around three months after your appointment. Preparation (recognition, language, admission or job offer) can take longer, so start early."],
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

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [audience, setAudience] = useState<Audience>("employee");
  const [interest, setInterest] = useState("Study abroad");
  const [message, setMessage] = useState("");
  const [note, setNote] = useState("");
  const isEmployer = audience === "employer";

  function switchTo(who: Audience) {
    setAudience(who);
    setMessage("");
    setNote("");
  }

  // "Enquire Now" on a job card fills in the candidate form
  useEffect(
    () =>
      onEnquire((job) => {
        setAudience("employee");
        setInterest("Skilled worker visa");
        setMessage(`I am interested in: ${job}`);
        setNote("");
      }),
    []
  );

  // "Partner With Us" and similar buttons open the form as employer or candidate
  useEffect(() => onChooseAudience(switchTo), []);

  // Front-end only: connect this to a backend or form service later
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNote(
      isEmployer
        ? "Thank you! Our recruitment team will contact you shortly."
        : "Thank you! We will contact you shortly."
    );
    formRef.current?.reset();
    setInterest("Study abroad");
    setMessage("");
  }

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
            <li><b>Corporate offices:</b> [Office address], Sri Lanka · [Office address], India</li>
            <li><b>Phone / WhatsApp:</b> [+94 XX XXX XXXX]</li>
            <li><b>Email:</b> [info@yourdomain.com]</li>
            <li><b>Hours:</b> [Mon–Fri 9:00–17:00, Sat 9:00–13:00]</li>
          </ul>
        </div>
        <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
          <div className="audience-switch" role="radiogroup" aria-label="I am">
            <label className={isEmployer ? "" : "on"}>
              <input type="radio" name="audience" value="employee" checked={!isEmployer} onChange={() => switchTo("employee")} />
              <b>I&apos;m an employee</b>
              <small>Looking to study or work abroad</small>
            </label>
            <label className={isEmployer ? "on" : ""}>
              <input type="radio" name="audience" value="employer" checked={isEmployer} onChange={() => switchTo("employer")} />
              <b>I&apos;m an employer</b>
              <small>Looking to hire skilled staff</small>
            </label>
          </div>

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
                    <option>Germany</option>
                    <option>Ireland</option>
                    <option>Netherlands</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>Candidates needed
                  <select name="headcount" defaultValue="1–5">
                    <option>1–5</option>
                    <option>6–20</option>
                    <option>21–50</option>
                    <option>50+</option>
                  </select>
                </label>
              </div>
              <label>Sector
                <select name="sector" defaultValue="Healthcare">
                  <option>Healthcare</option>
                  <option>Engineering</option>
                  <option>Skilled trades</option>
                  <option>IT</option>
                  <option>Logistics</option>
                  <option>Hospitality</option>
                  <option>Other</option>
                </select>
              </label>
              <label>Roles and requirements
                <textarea name="message" rows={4} placeholder="Job titles, qualifications, language level, start date" value={message} onChange={(e) => setMessage(e.target.value)} />
              </label>
              <button type="submit" className="btn btn-primary btn-block">Send Hiring Request</button>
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
                  <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)}>
                    <option>Study abroad</option>
                    <option>Skilled worker visa</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>Destination
                  <select name="country" defaultValue="Germany">
                    <option>Germany</option>
                    <option>Ireland</option>
                    <option>Netherlands</option>
                    <option>Not sure yet</option>
                  </select>
                </label>
              </div>
              <label>Message
                <textarea name="message" rows={4} placeholder="Your qualifications, experience and goals" value={message} onChange={(e) => setMessage(e.target.value)} />
              </label>
              <button type="submit" className="btn btn-primary btn-block">Send Enquiry</button>
            </>
          )}
          <p className="form-note" role="status" aria-live="polite">{note}</p>
        </form>
      </div>
    </section>
  );
}

/** Link that scrolls to the contact form with "employee" or "employer" already chosen. */
export function AudienceButton({ who, className, children }: { who: Audience; className?: string; children: React.ReactNode }) {
  return (
    <a href="#contact" className={className} onClick={(e) => { e.preventDefault(); chooseAudience(who); }}>
      {children}
    </a>
  );
}
