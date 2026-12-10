import Image from "next/image";
import Link from "next/link";
import Icon from "../shared/Icon";

/* "Are you an employee or an employer?" Two cards that lead to each portal's sign-up and log-in.
   Used on the home page, the Jobs page and /portal. */

const CARDS = [
  {
    who: "employee", icon: "user", img: "employer-person.jpg", eyebrow: "I'm an employee",
    title: "Find a skilled job abroad",
    text: "Create your free profile, see verified vacancies in your industry and follow your applications.",
    cta: "Register as employee",
  },
  {
    who: "employer", icon: "brief", img: "employer-team.jpg", eyebrow: "I'm an employer",
    title: "Hire qualified overseas staff",
    text: "Post vacancies, tell us what you need and receive screened candidates through an ethical process.",
    cta: "Register as employer",
  },
] as const;

export default function PortalChooser({ heading = true }: { heading?: boolean }) {
  return (
    <section className="section" id="get-started">
      <div className="container">
        {heading && (
          <div className="section-head">
            <p className="eyebrow">Get Started</p>
            <h2>Choose how you work with us</h2>
            <p className="section-sub">Employees and employers each have their own secure portal.</p>
          </div>
        )}
        <div className="choose-grid">
          {CARDS.map((c) => (
            <article className="choose-card" key={c.who}>
              <div className="choose-img">
                <Image src={`/assets/images/photos/${c.img}`} alt="" fill sizes="(max-width: 800px) 90vw, 560px" />
                <span className="choose-icon"><Icon name={c.icon} /></span>
              </div>
              <div className="choose-body">
                <p className="eyebrow">{c.eyebrow}</p>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <div className="choose-actions">
                  <Link href={`/${c.who}/register`} className="btn btn-primary">{c.cta}</Link>
                  <Link href={`/${c.who}/login`} className="btn btn-ghost">Log in</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
