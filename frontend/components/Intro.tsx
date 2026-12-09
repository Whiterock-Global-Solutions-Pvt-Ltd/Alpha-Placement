import { preload } from "react-dom";
import DestinationLink from "./DestinationLink";
import { ALPHA_PATH, LOOP_PATH } from "./alphaPaths";

/* Hero and key stats. About and values are on the About page (components/About.tsx). */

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
          <p className="alpha-kicker"><span>α</span> Alpha Placement · UK · Sri Lanka · India</p>
          <h1>
            Your path abroad, guided by experts <span className="grad">you can trust.</span>
          </h1>
          <p className="lead">
            Honest visa consultancy, overseas education guidance and ethical recruitment for Germany, Ireland and
            the Netherlands, with clear advice on eligibility, costs and timelines before you decide.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Book a Free Assessment</a>
            <a href="#destinations" className="btn btn-ghost">Explore Destinations</a>
          </div>
          <ul className="hero-trust">
            <li>No false guarantees</li>
            <li>Genuine employers &amp; universities</li>
            <li>Transparent fees</li>
          </ul>
        </div>

        <div className="alpha-art">
          <svg className="alpha-svg" viewBox="0 0 1460 1080" role="img" aria-label="Smiling university students, framed by the Alpha Placement α">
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
          <div className="alpha-chips">
            <DestinationLink to="germany" className="orbit-chip chip-de"><span className="flag flag-de"></span>Germany</DestinationLink>
            <DestinationLink to="ireland" className="orbit-chip chip-ie"><span className="flag flag-ie"></span>Ireland</DestinationLink>
            <DestinationLink to="netherlands" className="orbit-chip chip-nl"><span className="flag flag-nl"></span>Netherlands</DestinationLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="stats">
      <div className="container stats-grid">
        <div className="stat"><strong>157</strong><span>shortage occupation groups in Germany (2025 analysis)</span></div>
        <div className="stat"><strong>€0</strong><span>general tuition at most German public universities</span></div>
        <div className="stat"><strong>18&nbsp;months</strong><span>post-study job search permit in Germany</span></div>
        <div className="stat"><strong>3</strong><span>European destinations, one trusted advisor</span></div>
      </div>
    </section>
  );
}
