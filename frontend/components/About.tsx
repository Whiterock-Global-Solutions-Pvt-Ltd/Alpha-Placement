import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import DestinationLink from "./DestinationLink";

/* Sections of the About page (app/about/page.tsx).
   Elements with data-reveal fade in on scroll (see RevealOnScroll); --d staggers them. */

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const PHOTOS = "/assets/images/photos";

export function AboutHero() {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div className="page-hero-text">
          <nav className="breadcrumb hero-in" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About Us</span>
          </nav>
          <p className="alpha-kicker hero-in" style={delay(0.1)}><span>α</span> About Alpha Placement</p>
          <h1 className="hero-in" style={delay(0.2)}>
            Connecting people with global opportunities through <span className="grad">honest advice.</span>
          </h1>
          <p className="lead hero-in" style={delay(0.35)}>
            An international visa consultancy and placement service with its main office in the United Kingdom and
            corporate offices in Sri Lanka and India, helping students,
            professionals and families build their future in Germany, Ireland and the Netherlands.
          </p>
        </div>

        <div className="hero-collage" aria-hidden="true">
          <div className="collage-main">
            <Image src={`${PHOTOS}/hero-students.jpg`} alt="" fill priority sizes="(max-width: 900px) 90vw, 520px" />
          </div>
          <div className="collage-small">
            <Image src={`${PHOTOS}/students-group.jpg`} alt="" fill sizes="220px" />
          </div>
          <div className="collage-badge">
            <span className="flags">
              <span className="flag flag-de"></span><span className="flag flag-ie"></span><span className="flag flag-nl"></span>
            </span>
            <span><strong>3 destinations</strong>Germany · Ireland · Netherlands</span>
          </div>
          <div className="collage-plane"><Icon name="plane" /></div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div>
          <div data-reveal>
            <p className="eyebrow">Who We Are</p>
            <h2>Every international journey is an important life decision.</h2>
            <p>
              Alpha Placement is an international visa consultancy and placement service dedicated to helping
              students, professionals and families access opportunities abroad. Through personalised guidance,
              transparent processes and ethical recruitment practices, we support our clients throughout their journey
              towards international education, employment and travel.
            </p>
            <p>
              We make sure you understand your options, eligibility, costs, requirements and likely outcomes{" "}
              <em>before</em> you commit.
            </p>
          </div>
          <div className="about-photo" data-reveal style={delay(0.15)}>
            <Image src={`${PHOTOS}/insight-1.jpg`} alt="Consultant giving personalised advice" fill sizes="(max-width: 900px) 90vw, 560px" />
            <span className="about-photo-tag"><Icon name="pin" />UK · Sri Lanka · India</span>
          </div>
        </div>
        <div className="vm-cards">
          <article className="vm-card" data-reveal style={delay(0.1)}>
            <span className="vm-icon"><Icon name="search" /></span>
            <h3>Our Vision</h3>
            <p>
              To become a trusted and recognised international recruitment consultancy, empowering individuals to
              access global education, employment and career opportunities through ethical practices, professional
              guidance and reliable international partnerships.
            </p>
          </article>
          <article className="vm-card" data-reveal style={delay(0.25)}>
            <span className="vm-icon"><Icon name="plane" /></span>
            <h3>Our Mission</h3>
            <p>
              To provide comprehensive, transparent and personalised overseas recruitment, education and visa
              consultancy services by connecting aspiring individuals with genuine international opportunities.
            </p>
          </article>
          <div className="vm-photo" data-reveal style={delay(0.4)}>
            <Image src={`${PHOTOS}/insight-5.jpg`} alt="Passport with travel stamps" fill sizes="(max-width: 900px) 90vw, 560px" />
          </div>
        </div>
      </div>
    </section>
  );
}

const VALUES = [
  ["Honesty", "We provide realistic advice, communicate transparently and never guarantee visa approvals or outcomes beyond our control."],
  ["Integrity", "We maintain the highest ethical standards, never compromise document authenticity and work only with genuine employers and recognised educational institutions."],
  ["Clarity", "We ensure clients receive clear information about eligibility, documentation, fees, processing timelines, requirements and potential risks."],
  ["Care", "We recognise that every international journey represents an important life decision. We treat every client with respect, understanding and individual attention."],
  ["Compliance", "We are committed to following applicable immigration, recruitment, employment and data protection regulations in every country in which we operate."],
  ["Excellence", "We strive for the highest professional standards through careful application preparation, continuous improvement and dependable client support."],
];

export function BrandPromise() {
  return (
    <section className="section brand-promise">
      <div className="promise-glow" aria-hidden="true"></div>
      <div className="container narrow" data-reveal>
        <p className="eyebrow">Our Brand Promise</p>
        <blockquote>
          <p className="promise-lead">
            At Alpha Placement, we believe that every ambition deserves a genuine opportunity. We are committed to
            guiding our clients towards a brighter international future through trusted advice, ethical practices,
            meaningful partnerships and professional support.
          </p>
        </blockquote>
      </div>
    </section>
  );
}

const OFFICES = [
  { country: "United Kingdom", role: "Main Office", text: "Our head office and the centre of our international operations." },
  { country: "Sri Lanka", role: "Corporate Office", text: "Supporting students, professionals and families in Sri Lanka." },
  { country: "India", role: "Corporate Office", text: "Supporting students, professionals and families in India." },
];

export function Offices() {
  return (
    <section className="section section-tint" id="offices">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Our Offices</p>
          <h2>A global team, close to you</h2>
          <p className="section-sub">
            Our main office is in the United Kingdom, with corporate offices in Sri Lanka and India.
          </p>
        </div>
        <div className="office-grid">
          {OFFICES.map((o, i) => (
            <article className={`office${i === 0 ? " office-main" : ""}`} key={o.country} data-reveal style={delay(i * 0.12)}>
              <span className="office-icon"><Icon name="pin" /></span>
              <span className="office-role">{o.role}</span>
              <h3>{o.country}</h3>
              <p>{o.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Values() {
  return (
    <section className="section section-tint" id="values">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Our Core Values</p>
          <h2>What you can expect from us</h2>
        </div>
        <div className="values-grid">
          {VALUES.map(([title, text], i) => (
            <article className="value" key={title} data-reveal style={delay((i % 3) * 0.12)}>
              <span className="value-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const AUDIENCES: { icon: IconName; img: string; alt: string; title: string; text: string; href: string; cta: string }[] = [
  { icon: "cap", img: "insight-2.jpg", alt: "Students looking at a laptop together", title: "Students", text: "Honest eligibility checks, university and programme matching, and step-by-step help with your study visa.", href: "/#study", cta: "Study in Germany" },
  { icon: "brief", img: "employer-person.jpg", alt: "Skilled worker in safety gear", title: "Professionals", text: "Guidance on skilled work routes, qualification recognition and genuine job opportunities abroad.", href: "/#jobs", cta: "Browse jobs" },
  { icon: "users", img: "students-group.jpg", alt: "Two people planning together at a laptop", title: "Families", text: "Realistic advice when a move abroad affects the whole family: visa guidance, documents and pre-departure support.", href: "/services", cta: "Our services" },
  { icon: "shield", img: "employer-team.jpg", alt: "Employer shaking hands with a candidate", title: "Employers", text: "Screened, qualified candidates from Sri Lanka and South India, recruited ethically and compliantly.", href: "/#employers", cta: "Hire with us" },
];

export function WhoWeHelp() {
  return (
    <section className="section" id="who-we-help">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Who We Help</p>
          <h2>One trusted advisor for every step abroad</h2>
        </div>
        <div className="audience-grid">
          {AUDIENCES.map((a, i) => (
            <article className="audience" key={a.title} data-reveal style={delay(i * 0.12)}>
              <div className="audience-img">
                <Image src={`${PHOTOS}/${a.img}`} alt={a.alt} fill sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 280px" />
                <span className="audience-icon"><Icon name={a.icon} /></span>
              </div>
              <div className="audience-body">
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                <Link href={a.href} className="link-arrow">{a.cta}</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Commitment() {
  return (
    <section className="section section-dark">
      <div className="container about-grid">
        <div>
          <div data-reveal>
            <p className="eyebrow">Where We Work</p>
            <h2>Three European destinations, one trusted team.</h2>
            <p>
              We focus on the countries we know well, so our advice stays accurate and up to date. We verify current
              immigration rules, salary thresholds and embassy checklists before every application.
            </p>
          </div>
          <div className="dest-mosaic" data-reveal style={delay(0.15)}>
            <figure>
              <Image src={`${PHOTOS}/insight-4.jpg`} alt="Canal houses in Amsterdam" fill sizes="(max-width: 900px) 45vw, 270px" />
              <figcaption><span className="flag flag-nl"></span>Netherlands</figcaption>
            </figure>
            <figure>
              <Image src={`${PHOTOS}/insight-3.jpg`} alt="A street in Dublin" fill sizes="(max-width: 900px) 45vw, 270px" />
              <figcaption><span className="flag flag-ie"></span>Ireland</figcaption>
            </figure>
          </div>
          <div className="about-dest" data-reveal style={delay(0.3)}>
            <DestinationLink to="germany" className="orbit-chip"><span className="flag flag-de"></span>Germany</DestinationLink>
            <DestinationLink to="ireland" className="orbit-chip"><span className="flag flag-ie"></span>Ireland</DestinationLink>
            <DestinationLink to="netherlands" className="orbit-chip"><span className="flag flag-nl"></span>Netherlands</DestinationLink>
          </div>
        </div>
        <div>
          <p className="eyebrow" data-reveal>Our Commitments</p>
          <ul className="promise-list">
            {[
              ["No false guarantees.", "We never promise visas or jobs. Decisions rest with embassies and employers."],
              ["Genuine opportunities only.", "We work with real employers and recognised universities."],
              ["Transparent fees.", "You know what you pay and what for, before you start."],
              ["Authentic documents.", "We never alter or fabricate paperwork."],
            ].map(([title, text], i) => (
              <li key={title} data-reveal style={delay(0.1 + i * 0.1)}><strong>{title}</strong> {text}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function AboutCta() {
  return (
    <section className="section about-cta">
      <div className="container narrow" data-reveal>
        <h2>Ready to plan your next step?</h2>
        <p className="section-sub">Tell us about your goals and we will give you honest advice about your options.</p>
        <div className="hero-actions">
          <Link href="/#contact" className="btn btn-primary">Book a Free Assessment</Link>
          <Link href="/#faq" className="btn btn-ghost">Read the FAQ</Link>
        </div>
      </div>
    </section>
  );
}
