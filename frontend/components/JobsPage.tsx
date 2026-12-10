import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { JOBS } from "@/data/jobs";

/* Sections of the Jobs page (app/jobs/page.tsx). The job list itself is components/Jobs.tsx. */

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const PHOTOS = "/assets/images/photos";

export function JobsHero() {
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
            Find your next job <span className="grad">abroad.</span>
          </h1>
          <p className="lead hero-in" style={delay(0.35)}>
            Skilled and professional roles with genuine overseas employers. Every vacancy is checked before we share
            it, and we tell you honestly whether the visa route fits your profile.
          </p>
          <div className="hero-actions hero-in" style={delay(0.5)}>
            <a href="#jobs" className="btn btn-primary">Browse jobs</a>
            <a href="#contact" className="btn btn-ghost">Book a Free Assessment</a>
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
            <span><strong>{JOBS.length} opportunities</strong>Checked before we share them</span>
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

const APPLY_STEPS = [
  ["Choose a job", "Filter by country, sector or visa route and save the jobs that interest you."],
  ["Enquire", "Press Enquire Now on a job. The form below fills in the job for you."],
  ["Free assessment", "We check your qualifications, experience and language against the job and its visa route."],
  ["Apply with support", "If it is a fit, we help with your CV, recognition, documents and the visa application."],
];

export function HowToApply() {
  return (
    <section className="section" id="how-to-apply">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">How Applying Works</p>
          <h2>From job listing to job offer</h2>
          <p className="section-sub">No fees to enquire, and no promises we cannot keep. Decisions on jobs and visas rest with employers and authorities.</p>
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
