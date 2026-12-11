import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "../shared/Icon";
import { INDUSTRIES } from "@/data/industries";

/* Sections of the public Jobs page (app/(public)/jobs/page.tsx). The public site shows
   industries only; the vacancies themselves are in the employee portal after registering. */

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const PHOTOS = "/assets/images/photos";

export function JobsHero({ total }: { total: number }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div className="page-hero-text">
          <nav className="breadcrumb hero-in" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Jobs</span>
          </nav>
          <p className="alpha-kicker hero-in" style={delay(0.1)}><span>α</span> Overseas Jobs</p>
          <h1 className="hero-in" style={delay(0.2)}>
            Skilled jobs abroad, <span className="grad">by industry.</span>
          </h1>
          <p className="lead hero-in" style={delay(0.35)}>
            We recruit for qualified roles in seven industries. Register for free to see every current vacancy, apply in
            one step and follow your application.
          </p>
          <div className="hero-actions hero-in" style={delay(0.5)}>
            <Link href="/employee/register" className="btn btn-primary">Register to see jobs</Link>
            <a href="#industries" className="btn btn-ghost">Browse industries</a>
          </div>
        </div>

        <div className="hero-collage svc-collage" aria-hidden="true">
          <div className="collage-main">
            <Image src={`${PHOTOS}/employer-person.jpg`} alt="" fill priority sizes="(max-width: 900px) 90vw, 520px" />
          </div>
          <div className="collage-small">
            <Image src={`${PHOTOS}/employer-team.jpg`} alt="" fill sizes="220px" />
          </div>
          <div className="collage-badge">
            <span className="badge-ic"><Icon name="brief" /></span>
            <span><strong>{total} open {total === 1 ? "vacancy" : "vacancies"}</strong>Checked before we share them</span>
          </div>
          <div className="collage-plane"><Icon name="plane" /></div>
          <span className="collage-chip chip-a"><Icon name="shield" />Employer verified</span>
          <span className="collage-chip chip-b"><Icon name="visa" />Visa route checked</span>
          <span className="collage-chip chip-c"><Icon name="money" />Salary shown</span>
        </div>
      </div>
    </section>
  );
}

/** Industry cards with the number of open vacancies. `compact` is the home-page version. */
export function Industries({ counts, compact }: { counts: Record<string, number>; compact?: boolean }) {
  return (
    <section className={`section section-tint${compact ? " industries-compact" : ""}`} id="industries">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Industries</p>
          <h2>{compact ? "Industries we recruit for" : "Find your industry"}</h2>
          <p className="section-sub">
            Every vacancy is checked for a genuine employer and an eligible visa route. Register as an employee to see
            the jobs in your industry and apply.
          </p>
        </div>
        <div className="industry-grid">
          {INDUSTRIES.map((ind) => {
            const n = counts[ind.name] ?? 0;
            return (
              <article className="industry-card" key={ind.slug}>
                <div className="industry-top">
                  <span className="ct-sector-ic"><Icon name={ind.icon} /></span>
                  <span className={`industry-count${n ? "" : " zero"}`}>{n ? `${n} open ${n === 1 ? "role" : "roles"}` : "Register interest"}</span>
                </div>
                <h3>{ind.name}</h3>
                <p>{ind.summary}</p>
                {!compact && <ul className="sector-roles">{ind.roles.map((r) => <li key={r}>{r}</li>)}</ul>}
              </article>
            );
          })}
        </div>
        <div className="industry-cta">
          <Link href="/employee/register" className="btn btn-primary">Register to see vacancies</Link>
          {compact ? <Link href="/jobs" className="btn btn-ghost">About our jobs</Link> : <Link href="/employee/login" className="btn btn-ghost">I already have an account</Link>}
        </div>
      </div>
    </section>
  );
}

const APPLY_STEPS = [
  ["Register for free", "Create your employee account with your occupation, experience and languages."],
  ["See matching jobs", "Browse verified vacancies by industry and country in your portal."],
  ["Apply in one step", "Your saved profile goes with every application. Follow its status in the portal."],
  ["Apply with support", "If you are a fit, we help with recognition, documents and the visa application."],
];

export function HowToApply() {
  return (
    <section className="section" id="how-to-apply">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">How Applying Works</p>
          <h2>From registration to job offer</h2>
          <p className="section-sub">No fees to register or apply, and no promises we cannot keep. Decisions on jobs and visas rest with employers and authorities.</p>
        </div>
        <ol className="steps apply-steps">
          {APPLY_STEPS.map(([title, text], i) => (
            <li key={title}><span>{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
