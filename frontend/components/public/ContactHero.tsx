import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "../shared/Icon";

/* Hero of the Contact page (app/(public)/contact/page.tsx), in the same layout as the About, Services and Jobs heroes. */

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const PHOTOS = "/assets/images/photos";

export default function ContactHero() {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div className="page-hero-text">
          <nav className="breadcrumb hero-in" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact Us</span>
          </nav>
          <p className="alpha-kicker hero-in" style={delay(0.1)}><span>α</span> Contact Us</p>
          <h1 className="hero-in" style={delay(0.2)}>
            Talk to <span className="grad">our team.</span>
          </h1>
          <p className="lead hero-in" style={delay(0.35)}>
            Whether you want to work abroad or hire skilled staff, send us a message and we will reply with honest
            advice.
          </p>
          <div className="hero-actions hero-in" style={delay(0.5)}>
            <a href="#contact" className="btn btn-primary">Send a message</a>
            <a href="#faq" className="btn btn-ghost">Read the FAQ</a>
          </div>
        </div>

        <div className="hero-collage svc-collage" aria-hidden="true">
          <div className="collage-main">
            <Image src={`${PHOTOS}/contact-main.jpg`} alt="" fill priority sizes="(max-width: 900px) 90vw, 520px" />
          </div>
          <div className="collage-small">
            <Image src={`${PHOTOS}/students-group.jpg`} alt="" fill sizes="220px" />
          </div>
          <div className="collage-badge">
            <span className="badge-ic"><Icon name="mail" /></span>
            <span><strong>Free first assessment</strong>Honest advice, no guarantees</span>
          </div>
          <div className="collage-plane"><Icon name="plane" /></div>
          <span className="collage-chip chip-a"><Icon name="user" />Employees</span>
          <span className="collage-chip chip-b"><Icon name="brief" />Employers</span>
          <span className="collage-chip chip-c"><Icon name="check" />Quick reply</span>
        </div>
      </div>
    </section>
  );
}
