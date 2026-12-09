"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#destinations", label: "Destinations" },
  { href: "/#study", label: "Study in Germany" },
  { href: "/#jobs", label: "Jobs" },
  { href: "/#insights", label: "Guides" },
  { href: "/#faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header" id="top">
      <div className="container nav-wrap">
        <Link href="/" className="brand" aria-label="Alpha Placement home">
          <Image src="/assets/logo-cropped.png" alt="Alpha Placement Foreign Employment (Pvt) Ltd" width={1248} height={688} priority />
        </Link>
        <button
          className="nav-toggle"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span></span><span></span><span></span>
        </button>
        <nav className={`main-nav${open ? " open" : ""}`} aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>
          ))}
          <Link href="/#contact" className="btn btn-primary btn-sm" onClick={close}>Free Consultation</Link>
        </nav>
      </div>
    </header>
  );
}
