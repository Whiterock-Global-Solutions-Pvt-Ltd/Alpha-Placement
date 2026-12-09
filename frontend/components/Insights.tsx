"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Icon from "./Icon";
import { showDestination, type Destination } from "./events";

/* Dark carousel of guide cards with a round photo over blue arcs */

type Insight = { href: string; img: string; tag: string; title: string; text: string; read: string };

const INSIGHTS: Insight[] = [
  { href: "#germany", img: "insight-1.jpg", tag: "Skilled Work · Germany", title: "EU Blue Card 2026: what the €50,700 threshold means for you", text: "The standard salary, the lower €45,934.20 threshold for shortage roles, and who qualifies.", read: "3 min read" },
  { href: "#study", img: "insight-2.jpg", tag: "Study · Germany", title: "Are my A/L results enough to study in Germany?", text: "Direct admission, Studienkolleg and the Anabin check explained for Sri Lankan students.", read: "4 min read" },
  { href: "#ireland", img: "insight-3.jpg", tag: "Employment Permits · Ireland", title: "Critical Skills vs General Permit: which one fits your job?", text: "Salary thresholds, eligible occupations and what changed in the May 2026 lists.", read: "3 min read" },
  { href: "#netherlands", img: "insight-4.jpg", tag: "Skilled Migration · Netherlands", title: "Highly Skilled Migrant or Blue Card in the Netherlands?", text: "Why the Dutch employer applies, what a recognised sponsor is, and which route suits you.", read: "3 min read" },
  { href: "#faq", img: "insight-5.jpg", tag: "Stay Safe", title: "How to spot fake job offers and visa guarantees", text: "Fake letters, \"free study\" claims and promised visas: the warning signs to watch for.", read: "2 min read" },
];

const DEST_LINKS = ["#germany", "#ireland", "#netherlands"];

function handleLink(e: React.MouseEvent, href: string) {
  if (DEST_LINKS.includes(href)) {
    e.preventDefault();
    showDestination(href.slice(1) as Destination);
  }
}

export default function Insights() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState(1);
  const [index, setIndex] = useState(0);

  const step = useCallback(() => {
    const track = trackRef.current!;
    const card = track.firstElementChild as HTMLElement;
    return card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0");
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const perView = Math.max(1, Math.round(track.clientWidth / step()));
    setPages(Math.max(1, track.children.length - perView + 1));
    setIndex(Math.round(track.scrollLeft / step()));
  }, [step]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  function goTo(i: number) {
    const track = trackRef.current!;
    const card = track.children[Math.max(0, Math.min(i, pages - 1))] as HTMLElement;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }

  return (
    <section className="section section-deep" id="insights">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Guides &amp; Insights</p>
          <h2>Know the rules before you apply</h2>
        </div>

        <div className="carousel">
          <button className="car-btn car-prev" aria-label="Previous" disabled={index <= 0} onClick={() => goTo(index - 1)}>
            <Icon name="left" />
          </button>
          <div className="car-track" ref={trackRef} onScroll={() => requestAnimationFrame(measure)}>
            {INSIGHTS.map((item) => (
              <article className="insight" key={item.title}>
                <a href={item.href} className="insight-img" onClick={(e) => handleLink(e, item.href)}>
                  <span className="insight-circle">
                    <Image src={`/assets/images/photos/${item.img}`} alt="" fill sizes="260px" />
                  </span>
                </a>
                <div className="insight-body">
                  <span className="tag-pill">{item.tag}</span>
                  <h3><a href={item.href} onClick={(e) => handleLink(e, item.href)}>{item.title}</a></h3>
                  <p>{item.text}</p>
                  <p className="insight-meta">By Alpha Placement <span>|</span> {item.read}</p>
                </div>
              </article>
            ))}
          </div>
          <button className="car-btn car-next" aria-label="Next" disabled={index >= pages - 1} onClick={() => goTo(index + 1)}>
            <Icon name="right" />
          </button>
        </div>
        <div className="car-dots">
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} className={i === index ? "active" : ""} aria-label={`Go to slide ${i + 1}`} onClick={() => goTo(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
