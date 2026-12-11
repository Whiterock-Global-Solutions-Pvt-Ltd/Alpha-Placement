import Link from "next/link";
import { preload } from "react-dom";
import { COUNTRIES, COUNTRY_SLUGS } from "@/data/countries";
import { ALPHA_PATH, LOOP_PATH } from "./alphaPaths";

/* Hero, with a sliding strip of country key figures at the bottom (also shown in each Destinations tab). About and values are on the About page (components/About.tsx). */

/* Hero: built around the real α from the logo, as vectors so the edges stay sharp at any size.
   ALPHA_PATH is the α outline traced from the logo; alpha-colour.webp holds its blue-to-cyan colours.
   LOOP_PATH is the inside of its loop, where the photo sits (the globe in the logo).
   The letter "writes itself": each stroke is revealed by an invisible pen moving along it.
   Coordinates are in a 1460 x 1080 box. */
const PENS = [
  { d: "M352 862 C240 820 180 720 185 600 C195 380 380 150 610 140 C760 134 860 170 880 230 C870 290 845 330 818 362", w: 210 }, // loop
  { d: "M1385 122 C1250 170 1120 330 1000 520 C900 680 760 860 540 935 C380 985 220 940 120 815", w: 190 }, // main swoosh
  { d: "M1048 600 C1080 760 1150 900 1262 978", w: 200 }, // right leg
  { d: "M1312 58 C1110 90 950 250 720 632", w: 120 }, // thin cyan line
];

export function Hero() {
  // SVG <image> files are found late by the browser; preloading starts them with the page.
  preload("/assets/images/photos/hero-students.jpg", { as: "image", fetchPriority: "high" });
  preload("/assets/images/alpha/alpha-colour.webp", { as: "image", fetchPriority: "high" });
  return (
    <section className="alpha-hero">
      <div className="container alpha-grid">
        <div className="alpha-text">
          <p className="alpha-kicker"><span>α</span> Alpha Placement · UK · Sri Lanka</p>
          <h1>
            Your path abroad, guided by experts <span className="grad">you can trust.</span>
          </h1>
          <p className="lead">
            Honest visa consultancy and ethical recruitment for skilled workers, professionals and employers, with clear advice on eligibility, costs and timelines before you decide.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Book a Free Assessment</a>
            <a href="#destinations" className="btn btn-ghost">Explore Destinations</a>
          </div>
          <ul className="hero-trust">
            <li>No false guarantees</li>
            <li>Genuine employers</li>
            <li>No hidden fees</li>
          </ul>
        </div>

        <div className="alpha-art">
          <svg className="alpha-svg" viewBox="0 0 1460 1080" role="img" aria-label="Smiling young people, framed by the Alpha Placement α">
            <defs>
              <clipPath id="alpha-loop-clip"><path d={LOOP_PATH} /></clipPath>
              <clipPath id="alpha-shape-clip"><path d={ALPHA_PATH} /></clipPath>
              <mask id="alpha-pen-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1460" height="1080">
                {PENS.map((p, i) => (
                  <path key={i} className={`alpha-pen alpha-pen-${i + 1}`} d={p.d} strokeWidth={p.w} pathLength={1} />
                ))}
              </mask>
            </defs>

            <g className="alpha-photo" clipPath="url(#alpha-loop-clip)">
              <rect width="1460" height="1080" fill="#dcebfa" />
              <image href="/assets/images/photos/hero-students.jpg" x="240" y="170" width="600" height="750" preserveAspectRatio="xMidYMid slice" />
            </g>

            <g className="alpha-letter" mask="url(#alpha-pen-mask)">
              <image href="/assets/images/alpha/alpha-colour.webp" width="1460" height="1080" clipPath="url(#alpha-shape-clip)" />
            </g>
          </svg>
        </div>
      </div>
      <CountryTicker />
    </section>
  );
}

/* Country ticker: the regions we recruit for (Asia, Middle East, Europe), each a label followed by its countries.
   Flags are SVGs in public/assets/images/flags/<code>.svg. A country with a guide in data/countries.ts links to it.
   The list is drawn twice so the strip loops without a gap; only the first copy is read by screen readers
   and reachable by keyboard. */
const REGIONS: { name: string; countries: { code: string; name: string }[] }[] = [
  {
    name: "Asia",
    countries: [
      { code: "jp", name: "Japan" },
      { code: "kr", name: "South Korea" },
      { code: "sg", name: "Singapore" },
      { code: "my", name: "Malaysia" },
      { code: "mv", name: "Maldives" },
    ],
  },
  {
    name: "Middle East",
    countries: [
      { code: "ae", name: "UAE" },
      { code: "sa", name: "Saudi Arabia" },
      { code: "qa", name: "Qatar" },
      { code: "kw", name: "Kuwait" },
      { code: "om", name: "Oman" },
      { code: "bh", name: "Bahrain" },
    ],
  },
  {
    name: "Europe",
    countries: [
      { code: "de", name: "Germany" },
      { code: "ie", name: "Ireland" },
      { code: "nl", name: "Netherlands" },
      { code: "pl", name: "Poland" },
      { code: "ro", name: "Romania" },
      { code: "hr", name: "Croatia" },
      { code: "mt", name: "Malta" },
    ],
  },
];

/* Country name -> guide slug, for the countries that have a guide page. */
const GUIDE_SLUG = new Map(COUNTRY_SLUGS.map((slug) => [COUNTRIES[slug].name, slug]));

function CountryTicker() {
  return (
    <div className="hero-ticker" aria-label="Countries we recruit for in Asia, the Middle East and Europe">
      <div className="ticker-track">
        {[0, 1].map((copy) => {
          const hidden = copy > 0 || undefined;
          return REGIONS.map((region) => [
            <span key={`${copy}-${region.name}`} className="ticker-region" aria-hidden={hidden}>
              {region.name}
            </span>,
            ...region.countries.map((country) => {
              const slug = GUIDE_SLUG.get(country.name);
              const content = (
                <>
                  <img className="flag" src={`/assets/images/flags/${country.code}.svg`} alt="" width={36} height={24} />
                  {country.name}
                </>
              );
              const key = `${copy}-${country.code}`;
              return slug ? (
                <Link key={key} href={`/destinations/${slug}`} className="ticker-card" aria-hidden={hidden} tabIndex={copy > 0 ? -1 : undefined}>
                  {content}
                </Link>
              ) : (
                <span key={key} className="ticker-card" aria-hidden={hidden}>
                  {content}
                </span>
              );
            }),
          ]);
        })}
      </div>
    </div>
  );
}
