import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import DestinationLink from "./DestinationLink";
import ServiceSlider from "./ServiceSlider";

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
            Study, work and hire abroad with <span className="grad">expert guidance.</span>
          </h1>
          <p className="lead hero-in" style={delay(0.35)}>
            From your first eligibility check to your first week abroad, we guide students, skilled workers,
            professionals and employers through every step, with honest advice and verified opportunities.
          </p>
          <div className="hero-actions hero-in" style={delay(0.5)}>
            <Link href="/#contact" className="btn btn-primary">Book a Free Assessment</Link>
            <a href="#service-areas" className="btn btn-ghost">See our services</a>
          </div>
        </div>

        <div className="hero-collage svc-collage" aria-hidden="true">
          <div className="collage-main">
            <Image src={`${PHOTOS}/employer-team.jpg`} alt="" fill priority sizes="(max-width: 900px) 90vw, 520px" />
          </div>
          <div className="collage-small">
            <Image src={`${PHOTOS}/student.jpg`} alt="" fill sizes="220px" />
          </div>
          <div className="collage-badge">
            <span className="badge-ic"><Icon name="shield" /></span>
            <span><strong>4 services, 1 process</strong>Free first assessment</span>
          </div>
          <div className="collage-plane"><Icon name="brief" /></div>
          <span className="collage-chip chip-a"><Icon name="cap" />University Admissions</span>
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
    id: "students",
    icon: "cap",
    img: "students-group.jpg",
    alt: "Two students planning their studies on a laptop",
    title: "Overseas Education",
    who: "A/L students, diploma holders, graduates and working professionals",
    intro: "Honest guidance to the right university and programme, and a complete student visa application.",
    items: [
      "Academic profile assessment (O/L, A/L or Bachelor's)",
      "University and course shortlisting (DAAD, uni-assist)",
      "Direct entry or Studienkolleg route check via Anabin",
      "IELTS, TOEFL, TestDaF or Goethe planning",
      "Blocked account, tuition and budget planning",
      "Student visa documents and embassy appointment",
      "Accommodation guidance and pre-departure briefing",
    ],
    href: "/#study",
    cta: "Study in Germany guide",
  },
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
      "German, Dutch or English language plan",
      "Matching with verified employers and vacancies",
      "Interview preparation and contract review support",
      "Visa documentation and pre-departure support",
    ],
    href: "/#jobs",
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
      "Family move guidance where the route allows it",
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
    href: "/#employers",
    cta: "Hire with us",
  },
];

export function ServiceAreas() {
  return (
    <section className="section" id="service-areas">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">What We Do</p>
          <h2>Four services, one honest process</h2>
          <p className="section-sub">
            Whether you want to study, work or hire, you get the same careful eligibility check before anything else.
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
const PATHWAYS: { id: "germany" | "ireland" | "netherlands"; name: string; flag: string; routes: Route[] }[] = [
  {
    id: "germany",
    name: "Germany",
    flag: "flag-de",
    routes: [
      { name: "Student Visa (§16b)", figure: "€11,904 / year", text: "Blocked account funds for living costs; most public universities charge no general tuition." },
      { name: "EU Blue Card (§18g)", figure: "€50,700", text: "Standard salary; €45,934.20 for shortage occupations and recent graduates." },
      { name: "Skilled Worker (§18a / §18b)", figure: "Job offer", text: "Recognised degree or vocational qualification plus a specific qualified job." },
      { name: "Opportunity Card (§20a)", figure: "€1,091 / month", text: "Job-search visa for up to 12 months; at least 6 points; part-time work up to 20 hrs/week." },
      { name: "Recognition Partnership (§16d)", figure: "German A2", text: "Work while completing recognition, with employer support and a job offer." },
    ],
  },
  {
    id: "ireland",
    name: "Ireland",
    flag: "flag-ie",
    routes: [
      { name: "Critical Skills Permit", figure: "€40,904", text: "Strategically important skills, two-year job offer, no labour market test. Stamp 4 after 21 months." },
      { name: "General Employment Permit", figure: "€36,605", text: "Other eligible roles, usually after a 28-day Labour Market Needs Test. Stamp 4 after 57 months." },
      { name: "Long-stay D visa", figure: "After permit", text: "Applied for through AVATS once the permit is approved; New Delhi visa office covers Sri Lanka." },
    ],
  },
  {
    id: "netherlands",
    name: "Netherlands",
    flag: "flag-nl",
    routes: [
      { name: "Highly Skilled Migrant", figure: "€5,942 / month", text: "Age 30+ (€4,357 under 30), excluding holiday allowance. Employer must be an IND-recognised sponsor." },
      { name: "EU Blue Card", figure: "Degree + salary", text: "Highly qualified work; the employer does not need to be a recognised sponsor." },
      { name: "GVVA single permit", figure: "Labour test", text: "Regular jobs over 3 months where the employer shows no EU/EEA candidate was found." },
      { name: "Student residence permit", figure: "16 hrs / week", text: "Through an IND-recognised institution; full-time work allowed in June, July and August." },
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
            Key 2026 figures from our December 2026 research. Thresholds change every year, so we check the current
            figure on the official source before every application.
          </p>
        </div>
        <div className="path-grid">
          {PATHWAYS.map((c, i) => (
            <div className="path-col" key={c.id} data-reveal style={delay(i * 0.12)}>
              <h3><span className={`flag ${c.flag}`}></span>{c.name}</h3>
              <ul className="path-list">
                {c.routes.map((r) => (
                  <li key={r.name}>
                    <div className="path-head">
                      <strong>{r.name}</strong>
                      <span className="path-fig">{r.figure}</span>
                    </div>
                    <p>{r.text}</p>
                  </li>
                ))}
              </ul>
              <DestinationLink to={c.id} className="link-arrow">Full {c.name} guide</DestinationLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const SECTORS: { icon: IconName; title: string; roles: string[] }[] = [
  { icon: "heart", title: "Healthcare", roles: ["Registered nurses", "Doctors", "Pharmacists", "Physiotherapists", "Care workers"] },
  { icon: "shield", title: "Engineering & Construction", roles: ["Civil, mechanical & electrical engineers", "Electricians", "Plumbers & HVAC", "Welders", "Quantity surveyors"] },
  { icon: "filter", title: "Industrial & Technical", roles: ["Mechatronics", "Automation", "Maintenance technicians", "Metalworkers", "Process engineers"] },
  { icon: "search", title: "IT & Software", roles: ["Software developers", "Cybersecurity", "Cloud & infrastructure", "Data engineers", "IT project managers"] },
  { icon: "plane", title: "Transport & Logistics", roles: ["HGV & bus drivers", "HGV mechanics", "Logistics operations"] },
  { icon: "book", title: "Hospitality & Agri-food", roles: ["Chefs & cooks", "Meat & food processing", "Dairy & horticulture"] },
];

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
          {SECTORS.map((s, i) => (
            <article className="sector" key={s.title} data-reveal style={delay((i % 3) * 0.12)}>
              <div className="sector-head">
                <span className="vm-icon"><Icon name={s.icon} /></span>
                <h3>{s.title}</h3>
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
  ["Genuine offer or admission", "A verified job offer or a real university admission, never a fake letter."],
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
          <Track title="For students & candidates" icon="id" steps={CANDIDATE_STEPS} d={0} />
          <Track title="For employers" icon="clip" steps={EMPLOYER_STEPS} d={0.15} />
        </div>
      </div>
    </section>
  );
}

const BRING = [
  "Valid passport",
  "G.C.E. O/L and A/L certificates",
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
          <Link href="/#contact" className="btn btn-primary">Book a Free Assessment</Link>
          <Link href="/about" className="btn btn-ghost">About Alpha Placement</Link>
        </div>
      </div>
    </section>
  );
}
