"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "../shared/Icon";

/* Main menu of the public website, also shown above the employee and employer portals.
   Logged out: "Log in / Register" leads to /portal, where visitors choose a portal.
   Logged in: the button shows the person's first name and leads to their dashboard. */

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Visa Services" },
  { href: "/destinations", label: "Countries" },
  { href: "/jobs", label: "Jobs" },
  { href: "/contact", label: "Contact Us" },
];

export type HeaderAccount = { name: string; href: string } | null;

/** account: pass it when the page already knows who is logged in (portal pages).
    Leave it out on public pages: the header then asks /api/session, so those pages stay cached. */
export default function Header({ account }: { account?: HeaderAccount }) {
  const [open, setOpen] = useState(false);
  const [fetched, setFetched] = useState<HeaderAccount>(null);
  const path = usePathname();
  const close = () => setOpen(false);
  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));

  useEffect(() => {
    if (account !== undefined) return;
    let live = true;
    fetch("/api/session", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { user: null }))
      .then((d) => live && setFetched(d.user ? { name: d.user.name, href: d.user.href } : null))
      .catch(() => undefined);
    return () => { live = false; };
  }, [account, path]);

  const who = account !== undefined ? account : fetched;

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
          {who ? (
            <Link href={who.href} className="btn btn-primary btn-sm nav-account" onClick={close} title="Your dashboard">
              <Icon name="user" /> {who.name.trim().split(" ")[0] || "My account"}
            </Link>
          ) : (
            <Link href="/portal" className="btn btn-primary btn-sm" onClick={close}>Log in / Register</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
