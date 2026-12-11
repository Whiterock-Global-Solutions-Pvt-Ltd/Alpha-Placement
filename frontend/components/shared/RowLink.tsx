"use client";

import { useRouter } from "next/navigation";

/* A table row that opens `href` when clicked anywhere in it, not only on the name link.
   Clicks on the row's own links, buttons and form fields (e.g. the "Close" quick action) keep doing
   their own thing, and selecting text to copy it does not open the page. Ctrl/Cmd-click or a middle
   click opens it in a new tab. Keyboard users use the name link in the first cell, as before. */

const INTERACTIVE = "a, button, input, select, textarea, label, summary, dialog";

export default function RowLink({ href, children }: { href: string; children: React.ReactNode }) {
  const router = useRouter();

  function open(e: React.MouseEvent<HTMLTableRowElement>) {
    if ((e.target as HTMLElement).closest(INTERACTIVE)) return;
    if (window.getSelection()?.toString()) return; // the user was selecting text
    if (e.ctrlKey || e.metaKey || e.button === 1) window.open(href, "_blank", "noopener");
    else router.push(href);
  }

  return (
    <tr
      className="row-link"
      onClick={open}
      onAuxClick={(e) => { if (e.button === 1) open(e); }}
      onMouseEnter={() => router.prefetch(href)}
    >
      {children}
    </tr>
  );
}
