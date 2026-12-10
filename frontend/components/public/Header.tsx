"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* Main menu of the public website. "Log in / Register" leads to /portal, where visitors choose
   the employee or the employer portal. */

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Visa Services" },
  { href: "/destinations", label: "Countries" },
  { href: "/jobs", label: "Jobs" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const close = () => setOpen(false);
  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));

  return (
    <header className="site-header" id="top">
      <div className="container nav-wrap">
        <Link href="/" className="brand" aria-label="Alpha Placement home">
          <Image src="/assets/logo.png" alt="Alpha Placements Limited" width={912} height={436} priority />
        </Link>
        <button className="nav-toggle" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span></span><span></span><span></span>
        </button>
        <nav className={`main-nav${open ? " open" : ""}`} aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} className={isActive(l.href) ? "active" : undefined} aria-current={isActive(l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link href="/portal" className="btn btn-primary btn-sm" onClick={close}>Log in / Register</Link>
        </nav>
      </div>
    </header>
  );
}
