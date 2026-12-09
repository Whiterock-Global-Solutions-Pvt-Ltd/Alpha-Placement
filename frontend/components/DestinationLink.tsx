"use client";

import { showDestination, type Destination } from "./events";

/** A link to /#germany, /#ireland or /#netherlands that opens the right tab. */
export default function DestinationLink({
  to,
  className,
  children,
}: {
  to: Destination;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={`/#${to}`}
      className={className}
      onClick={(e) => {
        // On other pages (e.g. About) there is no Destinations section: let the link go to the home page.
        if (!document.getElementById("destinations")) return;
        e.preventDefault();
        showDestination(to);
      }}
    >
      {children}
    </a>
  );
}
