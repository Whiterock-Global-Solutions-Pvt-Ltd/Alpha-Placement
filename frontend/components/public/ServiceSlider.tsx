"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Icon from "../shared/Icon";

/** Service cards slider on the Services page. The layout follows the screen size (see .svc-* in globals.css):
    - 1024px and wider: 3D coverflow. The active card sits in front and its neighbours turn away.
    - Narrower: a swipeable row (native scroll-snap), one card on phones and two on tablets.
    Both modes advance on their own every few seconds. Mouse hover or keyboard focus pauses it; a touch pauses it
    until a few seconds after the finger lifts. Reduced motion turns auto-advance off. */
const INTERVAL = 5000;
const RESUME_AFTER_TOUCH = 4000;
const WIDE = "(min-width: 1024px)";

export default function ServiceSlider({ slides, labels }: { slides: ReactNode[]; labels: string[] }) {
  const n = slides.length;
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [touching, setTouching] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [wide, setWide] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const resumeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const size = window.matchMedia(WIDE);
    const sync = () => { setReduced(motion.matches); setWide(size.matches); };
    sync();
    motion.addEventListener("change", sync);
    size.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      size.removeEventListener("change", sync);
      window.clearTimeout(resumeTimer.current);
    };
  }, []);

  /* Row mode: the first card fully in view is the active one. */
  const slideStep = () => {
    const el = stage.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const second = el?.children[1] as HTMLElement | undefined;
    return first && second ? second.offsetLeft - first.offsetLeft : el?.clientWidth || 1;
  };

  const go = useCallback(
    (i: number) => {
      const next = ((i % n) + n) % n;
      if (wide) { setActive(next); return; }
      const el = stage.current;
      if (el) el.scrollTo({ left: next * slideStep(), behavior: reduced ? "auto" : "smooth" });
      setActive(next);
    },
    [n, wide, reduced]
  );

  useEffect(() => {
    const el = stage.current;
    if (wide || !el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(Math.min(n - 1, Math.round(el.scrollLeft / slideStep()))));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => { el.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [wide, n]);

  const playing = !hover && !focus && !touching && !reduced;
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      const el = stage.current;
      // Row mode on tablets shows two cards, so the end is reached before the last index: wrap to the start.
      const atEnd = !wide && el ? el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 : false;
      go(atEnd ? 0 : active + 1);
    }, INTERVAL);
    return () => window.clearTimeout(t);
  }, [active, playing, go, wide]);

  const touchStart = (x: number) => {
    window.clearTimeout(resumeTimer.current);
    setTouching(true);
    touchX.current = x;
  };
  const touchEnd = (x: number) => {
    // In 3D mode a swipe changes the card; in row mode the browser scrolls natively.
    if (wide && touchX.current !== null && Math.abs(x - touchX.current) > 40) go(active + (x < touchX.current ? 1 : -1));
    touchX.current = null;
    resumeTimer.current = window.setTimeout(() => setTouching(false), RESUME_AFTER_TOUCH);
  };

  return (
    <div
      className="svc-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="Our services"
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHover(true); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setHover(false); }}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) setFocus(true); }}
      onBlur={() => setFocus(false)}
    >
      <div
        ref={stage}
        className="svc-stage"
        onTouchStart={(e) => touchStart(e.touches[0].clientX)}
        onTouchEnd={(e) => touchEnd(e.changedTouches[0].clientX)}
      >
        {slides.map((slide, i) => {
          // Shortest signed distance from the active slide: -1 left, 0 front, 1 right, 2 behind (3D mode only).
          let o = (i - active + n) % n;
          if (o > n / 2) o -= n;
          const abs = Math.abs(o);
          return (
            <div
              key={i}
              className={`svc-slide${o === 0 ? " is-active" : ""}${o > 0 ? " is-right" : ""}${abs > 1 ? " is-hidden" : ""}`}
              style={{ "--o": o, "--abs": abs, "--z": 10 - abs } as CSSProperties}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${labels[i]}`}
              inert={wide && o !== 0}
              onClick={wide && o !== 0 ? () => go(i) : undefined}
            >
              {slide}
            </div>
          );
        })}
      </div>

      <div className="svc-controls">
        <button type="button" className="svc-arrow" onClick={() => go(active - 1)} aria-label="Previous service">
          <Icon name="left" />
        </button>
        <div className="svc-dots">
          {labels.map((label, i) => (
            <button
              type="button"
              key={label}
              className={`svc-dot${i === active ? " is-active" : ""}${i === active && playing ? " is-playing" : ""}`}
              style={{ "--t": `${INTERVAL}ms` } as CSSProperties}
              onClick={() => go(i)}
              aria-label={`Show ${label}`}
              aria-current={i === active}
            >
              <span className="svc-dot-fill" />
            </button>
          ))}
        </div>
        <button type="button" className="svc-arrow" onClick={() => go(active + 1)} aria-label="Next service">
          <Icon name="right" />
        </button>
      </div>
    </div>
  );
}
