import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon, { type IconName } from "../shared/Icon";
import ServiceSlider from "./ServiceSlider";
import { INDUSTRIES } from "@/data/industries";
import { REGIONS, type RegionId } from "@/data/regions";

/* Sections of the Services page (app/services/page.tsx).
   Elements with data-reveal fade in on scroll (see RevealOnScroll); --d staggers them.
   Figures come from the December 2026 country research; check them again when rules change. */

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const PHOTOS = "/assets/images/photos";

export function ServicesHero() {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div className="page-hero-text">
          <nav className="breadcrumb hero-in" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Services</span>
          </nav>
          <p className="alpha-kicker hero-in" style={delay(0.1)}><span>α</span> Our Services</p>
          <h1 className="hero-in" style={delay(0.2)}>
            Work and hire abroad with <span className="grad">expert guidance.</span>
          </h1>
          <p className="lead hero-in" style={delay(0.35)}>
            From your first eligibility check to your first week abroad, we guide skilled workers,
            professionals and employers through every step, with honest advice and verified opportunities.
          </p>
          <div className="hero-actions hero-in" style={delay(0.5)}>
            <Link href="/contact" className="btn btn-primary">Book a Free Assessment</Link>
            <a href="#service-areas" className="btn btn-ghost">See our services</a>
          </div>
        </div>

        <div className="hero-collage svc-collage" aria-hidden="true">
          <div className="collage-main">
            <Image src={`${PHOTOS}/services-main.jpg`} alt="" fill priority sizes="(max-width: 900px) 90vw, 520px" />
          </div>
          <div className="collage-small">
            <Image src={`${PHOTOS}/employer-person.jpg`} alt="" fill sizes="220px" />
          </div>
          <div className="collage-badge">
            <span className="badge-ic"><Icon name="shield" /></span>
            <span><strong>3 services, 1 process</strong>Free first assessment</span>
          </div>
          <div className="collage-plane"><Icon name="brief" /></div>
          <span className="collage-chip chip-a"><Icon name="shield" />Employer Verification</span>
          <span className="collage-chip chip-b"><Icon name="visa" />Visa Guidance</span>
          <span className="collage-chip chip-c"><Icon name="users" />Job Matching</span>
        </div>
      </div>
    </section>
  );
}

type Area = { id: string; icon: IconName; img: string; alt: string; title: string; who: string; intro: string; items: string[]; href: string; cta: string };

const AREAS: Area[] = [
  {
    id: "skilled-workers",
    icon: "brief",
    img: "employer-person.jpg",
    alt: "Skilled worker in a hard hat and safety vest",
    title: "Skilled Worker Placement",
    who: "Nurses, engineers, technicians, tradespeople, drivers and cooks",
    intro: "Matching qualified candidates with genuine vacancies and the right legal work route.",
    items: [
      "Qualification and experience review",
      "Recognition check (Anerkennung, ZAB, NMBI, CORU and others)",
      "Choice of route: skilled worker visa, Blue Card or employment permit",
      "English language plan",
      "Matching with verified employers and vacancies",
      "Interview preparation and contract review support",
      "Visa documentation and pre-departure support",
    ],
    href: "/jobs",
    cta: "Browse current jobs",
  },
  {
    id: "professionals",
    icon: "chart",
    img: "insight-1.jpg",
    alt: "Professional working on a laptop in a modern office",
    title: "Professional Careers",
    who: "IT specialists, engineers, finance and project professionals",
    intro: "Career moves for experienced professionals who meet the highly skilled salary routes.",
    items: [
      "Eligibility check for EU Blue Card, Highly Skilled Migrant and Critical Skills routes",
      "Salary threshold check against the current year's figures",
      "CV and LinkedIn profile written for European employers",
      "Introductions to recognised sponsor employers",
      "Opportunity Card (Germany) job-search planning",
    ],
    href: "/#destinations",
    cta: "Compare destinations",
  },
  {
    id: "employers",
    icon: "users",
    img: "employer-team.jpg",
    alt: "Employer shaking hands with a new team member",
    title: "Employer Recruitment",
    who: "Hospitals, care providers, manufacturers, contractors, logistics and hotels",
    intro: "Screened, work-ready candidates from Sri Lanka and South India, recruited ethically.",
    items: [
      "Job order and vacancy verification",
      "Candidate sourcing through approved channels",
      "CV screening, reference and credential checks",
      "Trade tests and language assessment",
      "Interview coordination and shortlists",
      "Work permit document coordination",
      "Arrival briefing and welfare follow-up after arrival",
    ],
    href: "/employer/register",
    cta: "Hire with us",
  },
];

export function ServiceAreas() {
  return (
    <section className="section" id="service-areas">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">What We Do</p>
          <h2>Three services, one honest process</h2>
          <p className="section-sub">
            Whether you want to work abroad or hire, you get the same careful eligibility check before anything else.
          </p>
        </div>
        <div data-reveal style={delay(0.1)}>
          <ServiceSlider
            labels={AREAS.map((a) => a.title)}
            slides={AREAS.map((a, i) => (
            <article className="svc-card" id={a.id} key={a.id}>
              <div className="svc-media">
                <Image src={`${PHOTOS}/${a.img}`} alt={a.alt} fill sizes="(max-width: 900px) 92vw, 580px" />
                <span className="svc-num" aria-hidden="true">0{i + 1}</span>
                <div className="svc-head">
                  <h3>{a.title}</h3>
                  <p className="svc-who">{a.who}</p>
                </div>
                <span className="svc-icon"><Icon name={a.icon} /></span>
              </div>
              <div className="svc-body">
                <p className="svc-intro">{a.intro}</p>
                <ul className="svc-list">
                  {a.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <Link href={a.href} className="svc-cta">
                  {a.cta}
                  <span className="svc-cta-ic"><Icon name="right" /></span>
                </Link>
              </div>
            </article>
            ))}
          />
        </div>
      </div>
    </section>
  );
}

type Route = { name: string; figure: string; text: string };
/* Main routes per region (data/regions.ts gives the name and flags). General guidance: rules change,
   so the current position is checked on the official source before every application. */
const PATHWAYS: { id: RegionId; routes: Route[] }[] = [
  {
    id: "asia",
    routes: [
      { name: "Japan: Specified Skilled Worker", figure: "Skills + Japanese test", text: "Caregiving, food service, construction, manufacturing and more. Needs a sector skills test and a Japanese test (JFT-Basic or JLPT N4)." },
      { name: "South Korea: Employment Permit System", figure: "EPS-TOPIK", text: "E-9 jobs in manufacturing, agriculture, fisheries and construction, run with the Sri Lanka Bureau of Foreign Employment." },
      { name: "Singapore: Work Permit / S Pass", figure: "Employer applies", text: "Work Permit for construction, manufacturing and services; S Pass for mid-skilled staff on a qualifying salary." },
      { name: "Malaysia & Maldives", figure: "Employer sponsored", text: "Work passes tied to a named employer and job, in manufacturing, plantations, tourism and healthcare." },
    ],
  },
  {
    id: "middle-east",
    routes: [
      { name: "Employer-sponsored work visa", figure: "Job offer first", text: "The employer sponsors your work visa and residence permit in the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain." },
      { name: "SLBFE registration", figure: "Before departure", text: "Every overseas job is registered with the Sri Lanka Bureau of Foreign Employment, which includes insurance cover." },
      { name: "Medical & attested documents", figure: "Pre-departure", text: "An approved medical check (GAMCA) and attested qualification certificates are needed for most work visas." },
      { name: "Residence ID on arrival", figure: "After arrival", text: "The employer completes your local medical, fingerprints and residence ID, such as the Emirates ID, Iqama or QID." },
    ],
  },
  {
    id: "europe",
    routes: [
      { name: "EU Blue Card", figure: "Degree + salary", text: "Highly qualified jobs that meet a national salary threshold, in most EU countries, with a path to settlement." },
      { name: "National skilled worker permits", figure: "Job offer", text: "Germany's Skilled Worker visa, Ireland's Employment Permits, the Netherlands' Highly Skilled Migrant route and similar." },
      { name: "Employer-led work permits", figure: "Employer applies", text: "In Poland, Romania, Croatia and Malta the employer obtains the work permit, then you apply for a national visa." },
      { name: "Recognition & language", figure: "Plan early", text: "Regulated jobs such as nursing and electrical work need qualifications recognised, and some need the local language." },
    ],
  },
];

export function Pathways() {
  return (
    <section className="section section-dark" id="pathways">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Visa &amp; Permit Routes</p>
          <h2>The legal routes we guide you through</h2>
          <p className="section-sub">
            The main work routes in Asia, the Middle East and Europe. Rules change every year, so we check the current
            position on the official source before every application.
          </p>
        </div>
        <div className="path-grid">
          {PATHWAYS.map((p, i) => {
            const region = REGIONS.find((r) => r.id === p.id)!;
            return (
              <div className="path-col" key={p.id} data-reveal style={delay(i * 0.12)}>
                <h3>
                  <span className="tab-flags" aria-hidden="true">
                    {region.countries.slice(0, 3).map((c) => (
                      <img key={c.code} src={`/assets/images/flags/${c.code}.svg`} alt="" width={22} height={15} />
                    ))}
                  </span>
                  {region.name}
                </h3>
                <ul className="path-list" role="list">
                  {p.routes.map((r) => (
                    <li key={r.name}>
                      <div className="path-head">
                        <strong>{r.name}</strong>
                        <span className="path-fig">{r.figure}</span>
                      </div>
                      <p>{r.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Sectors() {
  return (
    <section className="section section-tint" id="sectors">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Sectors We Recruit For</p>
          <h2>Focused on qualified roles employers struggle to fill</h2>
          <p className="section-sub">
            We concentrate on verifiable qualifications and experience. A shortage occupation is not a visa or a job
            offer, so every vacancy is checked before we present a candidate.
          </p>
        </div>
        <div className="sector-grid">
          {INDUSTRIES.map((s, i) => (
            <article className="sector" key={s.slug} data-reveal style={delay((i % 3) * 0.12)}>
              <div className="sector-head">
                <span className="vm-icon"><Icon name={s.icon} /></span>
                <h3>{s.name}</h3>
              </div>
              <ul className="sector-roles">
                {s.roles.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <p className="sector-note" data-reveal>
          We do not recruit for general unskilled labour. Roles such as general operatives, cleaners and retail
          assistants are usually not eligible for work permits.
        </p>
      </div>
    </section>
  );
}

const CANDIDATE_STEPS = [
  ["Free assessment", "Qualifications, experience, language, funds and goals reviewed in one meeting."],
  ["Route & recognition check", "We find the legal route and the authority that recognises your qualification."],
  ["Genuine job offer", "A verified job offer from a real employer, never a fake letter."],
  ["Documents & embassy", "Checklist, authentication, application forms and appointment preparation."],
  ["Pre-departure & arrival", "Travel briefing, SLBFE registration where needed, address and permit steps."],
];

const EMPLOYER_STEPS = [
  ["Verify the vacancy", "Role, salary, contract, permit route, language and accommodation agreed in writing."],
  ["Source & screen", "Approved advertising, identity and credential checks, trade and language tests."],
  ["Transparent offer", "Candidates receive clear written terms, employer details and any deductions."],
  ["Permit process", "You file with the authority; we prepare and track every candidate document."],
  ["Aftercare", "Arrival contact, welfare follow-up and a record of every placement."],
];

function Track({ title, icon, steps, d }: { title: string; icon: IconName; steps: string[][]; d: number }) {
  return (
    <div className="track" data-reveal style={delay(d)}>
      <h3><span className="vm-icon"><Icon name={icon} /></span>{title}</h3>
      <ol className="track-steps">
        {steps.map(([t, text], i) => (
          <li key={t}><span>{i + 1}</span><div><strong>{t}</strong><p>{text}</p></div></li>
        ))}
      </ol>
    </div>
  );
}

export function HowWeWork() {
  return (
    <section className="section" id="how-we-work">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">How We Work</p>
          <h2>A clear process for candidates and employers</h2>
        </div>
        <div className="track-grid">
          <Track title="For candidates" icon="id" steps={CANDIDATE_STEPS} d={0} />
          <Track title="For employers" icon="clip" steps={EMPLOYER_STEPS} d={0.15} />
        </div>
      </div>
    </section>
  );
}

const BRING = [
  "Valid passport",
  "Educational certificates",
  "Degree or diploma certificates and transcripts",
  "Experience and employer letters",
  "Language certificate (IELTS, Goethe, telc), if you have one",
  "Your CV",
];

export function Prepare() {
  return (
    <section className="section section-dark">
      <div className="container about-grid">
        <div data-reveal>
          <p className="eyebrow">Your First Consultation</p>
          <h2>What to bring</h2>
          <p>
            Bring what you have. Your first assessment is free, and we will tell you honestly which documents are
            missing and whether a route is realistic for you.
          </p>
          <ul className="bring-list">
            {BRING.map((b) => <li key={b}><Icon name="doc" />{b}</li>)}
          </ul>
        </div>
        <div>
          <p className="eyebrow" data-reveal>What We Never Do</p>
          <ul className="promise-list never-list">
            {[
              ["Guarantee a visa or job.", "Decisions rest with embassies, authorities and employers."],
              ["Claim embassy links.", "We are not affiliated with any embassy, and you are free to apply without an agent."],
              ["Alter documents.", "Every certificate and letter we submit is authentic."],
              ["Charge hidden fees.", "You know every cost before you start, in writing."],
              ["Present unverified jobs.", "Every employer and vacancy is checked before we share it."],
            ].map(([title, text], i) => (
              <li key={title} data-reveal style={delay(0.1 + i * 0.08)}><strong>{title}</strong> {text}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function ServicesCta() {
  return (
    <section className="section about-cta">
      <div className="container narrow" data-reveal>
        <h2>Not sure which service you need?</h2>
        <p className="section-sub">Tell us your goals. We will check your eligibility and explain your options, free of charge.</p>
        <div className="hero-actions">
          <Link href="/contact" className="btn btn-primary">Book a Free Assessment</Link>
          <Link href="/about" className="btn btn-ghost">About Alpha Placement</Link>
        </div>
      </div>
    </section>
  );
}
