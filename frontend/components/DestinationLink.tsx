import Link from "next/link";
import type { Destination } from "./events";

/** A link to a country guide page: /destinations/germany, /destinations/ireland or /destinations/netherlands. */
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
    <Link href={`/destinations/${to}`} className={className}>
      {children}
    </Link>
  );
}
