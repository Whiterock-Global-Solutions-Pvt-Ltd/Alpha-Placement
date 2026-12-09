import DestinationLink from "./DestinationLink";

/* Hero, key stats, about and values */

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow">Visa consultancy · Overseas education · Ethical recruitment</p>
          <h1>Your Path Abroad, <span>Guided by Experts</span> You Can Trust.</h1>
          <p className="lead">
            We help students, professionals and families from Sri Lanka, India and the Middle East understand their
            real options for studying and working in Germany, Ireland and the Netherlands, with clear advice on
            eligibility, costs and timelines before they decide.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Book a Free Assessment</a>
            <a href="#destinations" className="btn btn-ghost">Explore Destinations</a>
          </div>
          <ul className="hero-trust">
            <li>Realistic advice, no false guarantees</li>
            <li>Genuine employers &amp; recognised universities</li>
            <li>Transparent fees</li>
          </ul>
        </div>
        <div className="hero-card">
          <h3>Where we can take you</h3>
          <DestinationLink to="germany" className="country-pill"><span className="flag flag-de"></span>Germany<small>Study · Skilled work</small></DestinationLink>
          <DestinationLink to="ireland" className="country-pill"><span className="flag flag-ie"></span>Ireland<small>Employment permits</small></DestinationLink>
          <DestinationLink to="netherlands" className="country-pill"><span className="flag flag-nl"></span>Netherlands<small>Skilled migration</small></DestinationLink>
          <p className="hero-card-note">Not sure which route fits you? Start with a free profile check.</p>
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

export function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div>
          <p className="eyebrow">About Alpha Placement</p>
          <h2>Connecting people with global opportunities through honest advice.</h2>
          <p>
            Alpha Placement is an international visa consultancy and placement service dedicated to helping students,
            professionals and families access opportunities abroad. Through personalised guidance, transparent
            processes and ethical recruitment practices, we support our clients throughout their journey towards
            international education, employment and travel.
          </p>
          <p>
            Every international journey is an important life decision. We make sure you understand your options,
            eligibility, costs, requirements and likely outcomes <em>before</em> you commit.
          </p>
        </div>
        <div className="vm-cards">
          <article className="vm-card">
            <h3>Our Vision</h3>
            <p>
              To become one of the most trusted and recognised international visa and placement consultancies,
              connecting individuals and families across Sri Lanka, India and the Middle East with genuine global
              opportunities in education, employment and international mobility.
            </p>
          </article>
          <article className="vm-card">
            <h3>Our Mission</h3>
            <p>
              To empower students, professionals and families to pursue international opportunities through reliable
              visa consultancy, overseas education guidance and ethical recruitment services, with personalised
              support, accurate documentation and transparent guidance at every stage.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

const VALUES = [
  ["Honesty", "Realistic advice and transparent communication. We never guarantee visa approvals or outcomes beyond our control."],
  ["Integrity", "We never compromise document authenticity and work only with genuine employers and recognised institutions."],
  ["Clarity", "Clear information about eligibility, documentation, fees, processing timelines, requirements and risks."],
  ["Care", "Every client is treated with respect, understanding and individual attention."],
  ["Compliance", "We follow immigration, recruitment, employment and data protection rules in every country we operate in."],
  ["Excellence", "Careful application preparation, continuous improvement and dependable client support."],
];

export function Values() {
  return (
    <section className="section section-tint" id="values">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Our Core Values</p>
          <h2>What you can expect from us</h2>
        </div>
        <div className="values-grid">
          {VALUES.map(([title, text], i) => (
            <article className="value" key={title}>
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
