"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onShowDestination, type Destination } from "./events";

type Route = { title: string; text: string; color: "blue" | "green" | "grey" | "gold" };
type Country = {
  id: Destination;
  name: string;
  flag: string;
  heading: string;
  intro: string;
  tagsTitle: string;
  tags: string[];
  extraTitle?: string;
  extra?: string;
  note?: string;
  routes: Route[];
};

const COUNTRIES: Country[] = [
  {
    id: "germany",
    name: "Germany",
    flag: "flag-de",
    heading: "Germany: Skilled Worker Opportunities",
    intro:
      "Under the Skilled Immigration Act (Fachkräfteeinwanderungsgesetz), Germany offers several routes for qualified professionals and vocational workers. The right route depends on your qualification, job offer, occupation, salary and recognition.",
    tagsTitle: "Top shortage sectors",
    tags: ["Healthcare & Nursing", "Engineering & Green Tech", "IT & Software", "Skilled Trades (Handwerk)", "Logistics & Transport", "Hospitality (cooks)"],
    extraTitle: "Language planning",
    extra: "B1–B2 German for healthcare and trades; B2 English or German for IT and corporate roles.",
    routes: [
      { color: "blue", title: "EU Blue Card (§18g)", text: "Recognised degree or qualifying IT experience. 2026 salary: €50,700 standard, €45,934.20 for shortage roles and recent graduates." },
      { color: "green", title: "Skilled Worker Visa (§18a / §18b)", text: "Recognised degree or 2-year vocational qualification plus a specific qualified job offer." },
      { color: "grey", title: "Experience-Based Route (§6 BeschV)", text: "Non-regulated professions: qualification plus 2+ years' relevant experience and a minimum salary." },
      { color: "gold", title: "Opportunity Card (§20a)", text: "Points-based job-search visa for up to 12 months, with part-time work up to 20 hrs/week. Funds of €1,091/month required." },
    ],
  },
  {
    id: "ireland",
    name: "Ireland",
    flag: "flag-ie",
    heading: "Ireland: Employment Permits",
    intro:
      "Ireland uses a vacancy-led employment permit system. It is an EU member outside Schengen, with employment growing 2.1% year-on-year (Q3 2026).",
    tagsTitle: "Recruitment focus",
    tags: ["Doctors & Nurses", "Pharmacists", "Software & Cybersecurity", "Civil / Mechanical / Electrical Engineers", "Electricians & Welders", "Chefs", "Life Sciences", "HGV Drivers & Mechanics"],
    note: "A shortage is not a visa entitlement. Occupation, quota, employer eligibility and salary are checked for every job offer.",
    routes: [
      { color: "green", title: "Critical Skills Employment Permit", text: "For strategically important skills. Standard salary €40,904. Stamp 4 eligibility after 21 months." },
      { color: "blue", title: "General Employment Permit", text: "Other eligible roles, usually with a Labour Market Needs Test. Standard salary €36,605." },
      { color: "grey", title: "Other routes", text: "Seasonal, intra-company transfer, contract-for-services and internship permits for specific purposes." },
    ],
  },
  {
    id: "netherlands",
    name: "Netherlands",
    flag: "flag-nl",
    heading: "Netherlands: Skilled Migration",
    intro:
      "Dutch employers still struggle to fill roles in healthcare, education, industry, transport, ICT and technical occupations. The Dutch employer normally applies for the work permit.",
    tagsTitle: "In-demand fields",
    tags: ["Nurses & Care Staff", "Electrical / Mechanical Technicians", "Welders & HVAC", "ICT & Cybersecurity", "Truck Drivers & Logistics", "Food & Agri Industry"],
    extraTitle: "Key regions",
    extra: "Midden-Utrecht, FoodValley, Zuidoost-Brabant (Eindhoven), Zeeland, Drechtsteden and Groot Amsterdam.",
    routes: [
      { color: "blue", title: "Highly Skilled Migrant", text: "Qualifying specialist job with an IND-recognised sponsor employer and market-rate salary." },
      { color: "green", title: "EU Blue Card", text: "Highly qualified employment with higher education or permitted professional experience." },
      { color: "grey", title: "GVVA / Single Permit", text: "Regular paid jobs over 3 months, usually with a labour-market test." },
    ],
  },
];

type Stat = { value: string; label: string };

/* stats: each country's key figures from data/countries.ts, passed in by app/page.tsx so the full guide data stays on the server. */
export default function Destinations({ stats }: { stats: Record<Destination, Stat[]> }) {
  const [active, setActive] = useState<Destination>("germany");

  // Open the tab another section asked for, or the one in the URL hash
  useEffect(() => {
    const fromHash = window.location.hash.slice(1);
    if (COUNTRIES.some((c) => c.id === fromHash)) setActive(fromHash as Destination);
    return onShowDestination(setActive);
  }, []);

  return (
    <section className="section section-dark" id="destinations">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Destinations</p>
          <h2>Where we help you go</h2>
          <p className="section-sub">
            Figures are a 2026 research snapshot. Rules and thresholds change, so we verify the current position before every application.
          </p>
        </div>

        <div className="tabs" role="tablist">
          {COUNTRIES.map((c) => (
            <button
              key={c.id}
              className={`tab${active === c.id ? " active" : ""}`}
              role="tab"
              aria-selected={active === c.id}
              aria-controls={c.id}
              onClick={() => setActive(c.id)}
            >
              <span className={`flag ${c.flag}`}></span>
              {c.name}
            </button>
          ))}
        </div>

        {COUNTRIES.map((c) => (
          <div key={c.id} className={`tab-panel${active === c.id ? " active" : ""}`} id={c.id} role="tabpanel" hidden={active !== c.id}>
            <div className="dest-stats">
              {stats[c.id].map((st) => (
                <div className="dest-stat" key={st.label}>
                  <strong>{st.value}</strong>
                  <span>{st.label}</span>
                </div>
              ))}
            </div>
            <div className="dest-grid">
              <div>
                <h3>{c.heading}</h3>
                <p>{c.intro}</p>
                <h4>{c.tagsTitle}</h4>
                <ul className="tag-list">
                  {c.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                {c.extraTitle && (
                  <>
                    <h4>{c.extraTitle}</h4>
                    <p>{c.extra}</p>
                  </>
                )}
                {c.note && <p className="note">{c.note}</p>}
                <Link href={`/destinations/${c.id}`} className="btn btn-primary dest-guide-btn">
                  Read the full {c.name} guide
                </Link>
              </div>
              <div className="route-cards">
                {c.routes.map((r) => (
                  <div key={r.title} className={`route route-${r.color}`}>
                    <h5>{r.title}</h5>
                    <p>{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
