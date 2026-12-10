import Image from "next/image";
import Link from "next/link";
import Icon, { type IconName } from "../shared/Icon";

/* Floating service chips around the logo on arcs */
const CHIPS: { label: string; icon: IconName; color: string; pos: string }[] = [
  { label: "Visa Guidance", icon: "visa", color: "c-blue", pos: "pos-top" },
  { label: "Employer Verification", icon: "shield", color: "c-gold", pos: "pos-l1" },
  { label: "Language Test Planning", icon: "lang", color: "c-green", pos: "pos-l2" },
  { label: "Qualification Recognition", icon: "search", color: "c-blue", pos: "pos-l3" },
  { label: "Document Preparation", icon: "doc", color: "c-purple", pos: "pos-l4" },
  { label: "Contract & Salary Checks", icon: "money", color: "c-green", pos: "pos-r1" },
  { label: "Job Matching", icon: "brief", color: "c-purple", pos: "pos-r2" },
  { label: "Embassy Appointment Prep", icon: "cal", color: "c-gold", pos: "pos-r3" },
  { label: "Pre-Departure Support", icon: "plane", color: "c-blue", pos: "pos-r4" },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Our Services</p>
          <h2>Everything for your journey abroad, in one place</h2>
          <p className="section-sub">
            From the first eligibility check to settling in, we guide you through every step with honest, accurate advice.
          </p>
        </div>

        <div className="hub">
          <div className="hub-arcs" aria-hidden="true"><span></span><span></span><span></span></div>
          <div className="hub-photo">
            <Image src="/assets/logo.png" alt="Alpha Placements Limited" className="hub-fallback" width={912} height={436} />
          </div>
          <ul className="hub-chips">
            {CHIPS.map((c) => (
              <li key={c.label} className={`chip ${c.color} ${c.pos}`}>
                <Icon name={c.icon} />
                {c.label}
              </li>
            ))}
          </ul>
        </div>
        <div className="services-more">
          <Link href="/services" className="btn btn-primary">Explore All Services</Link>
        </div>
      </div>
    </section>
  );
}
