/* Study in Germany guide and the step-by-step process */

const STUDY_CARDS: { title: string; items: React.ReactNode[] }[] = [
  {
    title: "Visa Categories",
    items: [
      <><b>Student Visa §16b</b>: Bachelor&apos;s &amp; Master&apos;s</>,
      <><b>Applicant Visa §17(2)</b>: to secure a university place</>,
      <><b>Preparatory Studies</b>: Studienkolleg &amp; language prep</>,
      <><b>Doctoral Studies</b>: PhD &amp; research</>,
    ],
  },
  {
    title: "Academic Eligibility",
    items: [
      "A/L results checked via Anabin",
      "Direct entry or Studienkolleg + FSP exam",
      "Master's: recognised Bachelor's in a matching subject",
      "The university makes the final decision",
    ],
  },
  {
    title: "Language",
    items: [
      <><b>German-taught</b>: B2–C1 (TestDaF, DSH, Goethe)</>,
      <><b>English-taught</b>: IELTS Academic / TOEFL iBT</>,
      <><b>Studienkolleg</b>: B1–B2 German</>,
      "Always check each course's rules",
    ],
  },
  {
    title: "2026 Financial Proof",
    items: [
      <><b>€11,904</b> per year in a blocked account (€992/month)</>,
      "Or a scholarship / Verpflichtungserklärung",
      "Public tuition usually €0 (except Baden-Württemberg & Bavaria)",
      "Semester contribution €70–€430",
    ],
  },
  {
    title: "Colombo Embassy Process",
    items: [
      "Register on the Consular Services Portal",
      "2 complete application sets",
      "Authenticated O/L & A/L, CV, motivation letter",
      "About 3 months processing · €75 visa fee",
    ],
  },
  {
    title: "Work & After Study",
    items: [
      "140 full or 280 half days per year",
      "Part-time jobs in hospitality, retail, university",
      "18-month job-search permit after graduation",
      "EU Blue Card & skilled worker routes",
    ],
  },
];

export function Study() {
  return (
    <section className="section section-tint" id="study">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Overseas Education</p>
          <h2>Study in Germany: Student Visa Guide for Sri Lankan Students</h2>
          <p className="section-sub">
            Globally recognised degrees, low or no tuition at most public universities, many English-taught
            Master&apos;s programmes and part-time work rights.
          </p>
        </div>
        <div className="study-grid">
          {STUDY_CARDS.map((card) => (
            <article className="study-card" key={card.title}>
              <h3>{card.title}</h3>
              <ul>{card.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="warning-box">
          <strong>Avoid:</strong> fake admission letters, &quot;free study&quot; claims and anyone who guarantees a visa.
          A general German language course on its own does not qualify for a student visa.
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  ["Free Profile Assessment", "We review your nationality, qualifications, experience, language level and funds to find the right route."],
  ["Recognition & Route Check", "Credential evaluation through Anabin / ZAB or the competent recognition authority."],
  ["Language Certification", "Plan and achieve the German or English level your route requires (Goethe, telc, IELTS)."],
  ["Admission or Job Offer", "Secure a genuine university admission or a verified job offer from a real employer."],
  ["Embassy Application", "Register on the Consular Services Portal, prepare your checklist and attend your appointment."],
  ["Arrival & Settling In", "Address registration, residence permit, health insurance and starting your studies or job."],
];

export function Process() {
  return (
    <section className="section" id="process">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">How It Works</p>
          <h2>Step-by-step process from Sri Lanka</h2>
        </div>
        <ol className="steps">
          {STEPS.map(([title, text], i) => (
            <li key={title}><span>{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
