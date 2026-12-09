"use client";

import { useEffect } from "react";

/** Fades elements marked with data-reveal into view as they scroll onto the screen.
    Without JavaScript nothing is hidden: the hiding CSS only applies once <html> has the reveal-ready class. */
export default function RevealOnScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    root.classList.add("reveal-ready");
    items.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
