"use client";

import { showDestination, type Destination } from "./events";

/** A link to #germany / #ireland / #netherlands that opens the right tab. */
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
      href={`#${to}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        showDestination(to);
      }}
    >
      {children}
    </a>
  );
}
