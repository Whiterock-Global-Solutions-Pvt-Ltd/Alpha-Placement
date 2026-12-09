"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Start every new page at the top, even when the link was clicked far down the page (e.g. in the footer).
    Links to a section (/#contact) are left alone so they still land on that section. */
export default function ScrollToTop() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false; // first load: keep the browser's own scroll position
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
