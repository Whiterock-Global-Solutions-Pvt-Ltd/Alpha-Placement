import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "../shared/Icon";
import { COUNTRIES, COUNTRY_SLUGS, type Country } from "@/data/countries";

/* Sections of a country guide page (app/destinations/[country]/page.tsx). Content lives in data/countries.ts.
   Elements with data-reveal fade in on scroll (see RevealOnScroll); --d staggers them. */

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const PHOTOS = "/assets/images/photos";

function Head({ eyebrow, title, sub, light }: { eyebrow: string; title: string; sub?: string; light?: boolean }) {
  return (
    <div className={`section-head${light ? " ct-head-light" : ""}`} data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}

export function CountryHero({ c }: { c: Country }) {
  return (
    <section className="page-hero ct-hero">
      <div className="container page-hero-grid">
        <div className="page-hero-text">
          <nav className="breadcrumb hero-in" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/destinations">Countries</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.name}</span>
          </nav>
          <p className="alpha-kicker hero-in ct-kicker" style={delay(0.1)}>
            <span className={`flag ${c.flag}`}></span> {c.name} Country Guide 2026
          </p>
          <h1 className="hero-in" style={delay(0.2)}>
            {c.headline[0]} <span className="grad">{c.headline[1]}</span>
          </h1>
          <p className="lead hero-in" style={delay(0.35)}>{c.lead}</p>
          <div className="hero-actions hero-in" style={delay(0.5)}>
            <Link href="/contact" className="btn btn-primary">Book a Free Assessment</Link>
            <a href="#routes" className="btn btn-ghost">See visa routes</a>
          </div>
        </div>

        <div className="hero-collage svc-collage" aria-hidden="true">
          <div className="collage-main">
            <Image src={`${PHOTOS}/${c.photos.main}`} alt="" fill priority sizes="(max-width: 900px) 90vw, 520px" />
          </div>
          <div className="collage-small">
            <Image src={`${PHOTOS}/${c.photos.small}`} alt="" fill sizes="220px" />
          </div>
          <div className="collage-badge">
            <span className={`flag ${c.flag} ct-badge-flag`}></span>
            <span><strong>{c.badge.title}</strong>{c.badge.text}</span>
          </div>
          <div className="collage-plane"><Icon name="plane" /></div>
          {c.chips.map(([icon, label], i) => (
            <span key={label} className={`collage-chip chip-${"abc"[i]}`}><Icon name={icon} />{label}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CountryStats({ c }: { c: Country }) {
  return (
    <section className="ct-stats-wrap" aria-label={`${c.name} key figures`}>
      <div className="container ct-stats">
        {c.stats.map((s, i) => (
          <div className="ct-stat" key={s.label} data-reveal style={delay(i * 0.08)}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CountryOverview({ c }: { c: Country }) {
  return (
    <section className="section ct-overview">
      <div className="container about-grid">
        <div data-reveal>
          <p className="eyebrow">Overview</p>
          <h2>{c.overview.heading}</h2>
          {c.overview.text.map((t) => <p key={t}>{t}</p>)}
        </div>
        <dl className="ct-facts" data-reveal style={delay(0.15)}>
          {c.overview.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function CountryRoutes({ c }: { c: Country }) {
  return (
    <section className="section section-tint" id="routes">
      <div className="container">
        <Head
          eyebrow="Visa & Permit Routes"
          title={`Legal routes to ${c.name}`}
          sub="2026 figures from our December 2026 research. We check the current threshold on the official source before every application."
        />
        <div className="ct-routes">
          {c.routes.map((r, i) => (
            <article className="ct-route" key={r.name} data-reveal style={delay((i % 3) * 0.1)}>
              <div className="ct-route-top">
                <span className={`ct-tag ct-tag-${r.tag.replace(" ", "-").toLowerCase()}`}>{r.tag}</span>
                {r.law && <span className="ct-law">{r.law}</span>}
              </div>
              <h3>{r.name}</h3>
              <p className="ct-for">{r.forWho}</p>
              <div className="ct-figure">
                <strong>{r.figure}</strong>
                <span>{r.figureNote}</span>
              </div>
              <ul className="ct-points">
                {r.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CountrySectors({ c }: { c: Country }) {
  return (
    <section className="section">
      <div className="container">
        <Head eyebrow="In-Demand Jobs" title={c.sectorsTitle} />
        <div className="ct-sectors">
          {c.sectors.map((s, i) => (
            <article className="ct-sector" key={s.title} data-reveal style={delay((i % 3) * 0.1)}>
              <span className="ct-sector-ic"><Icon name={s.icon} /></span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.roles}</p>
                {s.note && <span className="ct-sector-note">{s.note}</span>}
              </div>
            </article>
          ))}
        </div>
        <p className="ct-callout" data-reveal><Icon name="shield" />{c.sectorNote}</p>
      </div>
    </section>
  );
}

export function CountryRegions({ c }: { c: Country }) {
  return (
    <section className="section section-dark">
      <div className="container">
        <Head eyebrow="Regions" title={`Where the jobs are in ${c.name}`} sub={c.regionNote} light />
        <div className="ct-regions">
          {c.regions.map((r, i) => (
            <div className="ct-region" key={r.name} data-reveal style={delay((i % 3) * 0.1)}>
              <span className="ct-region-pin"><Icon name="pin" /></span>
              <h3>{r.name}</h3>
              <p className="ct-region-detail">{r.detail}</p>
              <p>{r.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CountryMoney({ c }: { c: Country }) {
  return (
    <section className="section">
      <div className="container ct-two">
        <div className="ct-panel" data-reveal>
          <p className="eyebrow">Money</p>
          <h2>{c.money.title}</h2>
          <p className="ct-panel-intro">{c.money.intro}</p>
          <table className="ct-table">
            <tbody>
              {c.money.rows.map(([k, v]) => (
                <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="ct-small">{c.money.note}</p>
        </div>
        <div className="ct-panel" data-reveal style={delay(0.15)}>
          <p className="eyebrow">Requirements</p>
          <h2>{c.checks.title}</h2>
          <table className="ct-table">
            <tbody>
              {c.checks.rows.map(([k, v]) => (
                <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="ct-small">{c.checks.note}</p>
        </div>
      </div>
    </section>
  );
}

export function CountryProcess({ c }: { c: Country }) {
  return (
    <section className="section section-tint">
      <div className="container">
        <Head eyebrow="Step by Step" title={`How the ${c.name} process works`} />
        <div className={`track-grid${c.tracks.length === 1 ? " ct-one-track" : ""}`}>
          {c.tracks.map((t, i) => (
            <div className="track" key={t.title} data-reveal style={delay(i * 0.15)}>
              <h3><span className="vm-icon"><Icon name={t.icon} /></span>{t.title}</h3>
              <ol className="track-steps">
                {t.steps.map(([title, text], n) => (
                  <li key={title}><span>{n + 1}</span><div><strong>{title}</strong><p>{text}</p></div></li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CountryDocs({ c }: { c: Country }) {
  return (
    <section className="section">
      <div className="container">
        <Head eyebrow="Documents" title="What to prepare" sub="Bring what you have to your free assessment. We will tell you honestly what is missing." />
        <div className={`ct-docs${c.documents.length === 1 ? " ct-docs-one" : ""}`}>
          {c.documents.map((d, i) => (
            <div className="ct-doc" key={d.title} data-reveal style={delay(i * 0.15)}>
              <h3><Icon name="clip" />{d.title}</h3>
              <ul>
                {d.items.map((item) => <li key={item}><Icon name="doc" />{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CountryFaq({ c }: { c: Country }) {
  return (
    <section className="section section-tint">
      <div className="container narrow">
        <Head eyebrow="FAQ" title={`Questions about ${c.name}`} />
        <div className="ct-faq">
          {c.faq.map(([q, a], i) => (
            <details key={q} data-reveal style={delay(i * 0.05)} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OtherCountries({ c }: { c: Country }) {
  const others = COUNTRY_SLUGS.filter((s) => s !== c.slug).map((s) => COUNTRIES[s]);
  return (
    <section className="section">
      <div className="container">
        <Head eyebrow="Compare" title="Explore our other destinations" />
        <div className="ct-others">
          {others.map((o, i) => (
            <Link href={`/destinations/${o.slug}`} className="ct-other" key={o.slug} data-reveal style={delay(i * 0.12)}>
              <Image src={`${PHOTOS}/${o.photos.main}`} alt="" fill sizes="(max-width: 700px) 92vw, 560px" />
              <span className="ct-other-body">
                <span className={`flag ${o.flag}`}></span>
                <strong>{o.name}</strong>
                <span>{o.lead.split(". ")[0]}.</span>
                <span className="ct-other-cta">View guide <Icon name="right" /></span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CountryCta({ c }: { c: Country }) {
  return (
    <section className="section about-cta">
      <div className="container narrow" data-reveal>
        <h2>Is {c.name} the right move for you?</h2>
        <p className="section-sub">
          Book a free assessment. We will check your eligibility for each {c.name} route and explain your options honestly.
        </p>
        <div className="hero-actions">
          <Link href="/contact" className="btn btn-primary">Book a Free Assessment</Link>
          <Link href="/services" className="btn btn-ghost">Our Services</Link>
        </div>
        <p className="ct-disclaimer">
          This guide is general information from our December 2026 research, not legal advice. Rules, thresholds and
          fees change, and no visa, permit or job is ever guaranteed.
        </p>
      </div>
    </section>
  );
}
