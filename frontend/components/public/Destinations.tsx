"use client";

import { useEffect, useState } from "react";
import { onShowDestination } from "./events";
import { REGIONS, type RegionId } from "@/data/regions";
import { INDUSTRY_NAMES } from "@/data/industries";

/* Destinations: one tab per region (data/regions.ts) with its main points and countries. */
export default function Destinations() {
  const [active, setActive] = useState<RegionId>("asia");

  // Open the region in the URL hash (#asia, #middle-east, #europe), now and whenever the hash changes,
  // or the one another section asks for.
  useEffect(() => {
    const fromHash = () => {
      const region = REGIONS.find((r) => r.id === window.location.hash.slice(1));
      if (!region) return;
      setActive(region.id);
      // The browser could not scroll to the panel while it was hidden, so bring the section into view.
      document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    const stop = onShowDestination(setActive);
    return () => {
      window.removeEventListener("hashchange", fromHash);
      stop();
    };
  }, []);

  return (
    <section className="section section-dark" id="destinations">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Destinations</p>
          <h2>Where we help you go</h2>
          <p className="section-sub">
            Jobs across Asia, the Middle East and Europe. Rules and thresholds change, so we verify the current position before every application.
          </p>
        </div>

        <div className="tabs" role="tablist">
          {REGIONS.map((r) => (
            <button
              key={r.id}
              className={`tab${active === r.id ? " active" : ""}`}
              role="tab"
              aria-selected={active === r.id}
              aria-controls={r.id}
              onClick={() => setActive(r.id)}
            >
              <span className="tab-flags" aria-hidden="true">
                {r.countries.slice(0, 3).map((c) => (
                  <img key={c.code} src={`/assets/images/flags/${c.code}.svg`} alt="" width={22} height={15} />
                ))}
              </span>
              {r.name}
            </button>
          ))}
        </div>

        {REGIONS.map((r) => {
          const isActive = active === r.id;
          return (
            <div key={r.id} className={`tab-panel${isActive ? " active" : ""}`} id={r.id} role="tabpanel" hidden={!isActive}>
              <div className="dest-grid">
                <div className="dest-main">
                  <h3>{r.heading}</h3>
                  <p>{r.intro}</p>
                  <h4>Job categories</h4>
                  <ul className="tag-list">
                    {INDUSTRY_NAMES.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  <h4>Countries</h4>
                  <ul className="region-flags">
                    {r.countries.map((c) => (
                      <li key={c.code}>
                        <div className="region-flag-card">
                          <img className="region-flag-img" src={`/assets/images/flags/${c.code}.svg`} alt="" width={44} height={30} />
                          <span className="region-flag-name">{c.name}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="route-cards">
                  {r.points.map((p) => (
                    <div key={p.title} className={`route route-${p.color}`}>
                      <h5>{p.title}</h5>
                      <p>{p.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
