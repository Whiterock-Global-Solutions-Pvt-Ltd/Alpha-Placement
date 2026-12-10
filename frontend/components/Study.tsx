/* The step-by-step process (the Study in Germany section was removed: the site covers work routes only) */

const STEPS = [
  ["Free Profile Assessment", "We review your nationality, qualifications, experience, language level and funds to find the right route."],
  ["Recognition & Route Check", "Credential evaluation through Anabin / ZAB or the competent recognition authority."],
  ["Language Certification", "Plan and achieve the German or English level your route requires (Goethe, telc, IELTS)."],
  ["Verified Job Offer", "Secure a genuine job offer from a real, verified employer."],
  ["Embassy Application", "Register on the Consular Services Portal, prepare your checklist and attend your appointment."],
  ["Arrival & Settling In", "Address registration, residence permit, health insurance and starting your new job."],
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
