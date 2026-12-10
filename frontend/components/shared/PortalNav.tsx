"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon, { type IconName } from "./Icon";

export type NavItem = { href: string; label: string; icon: IconName; count?: number };

export default function PortalNav({ items }: { items: NavItem[] }) {
  const path = usePathname();
  // The longest matching link wins, so "Post a vacancy" is active on its page instead of "My vacancies".
  const active = items
    .filter((i) => path === i.href || path.startsWith(i.href + "/"))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <nav className="portal-nav" aria-label="Portal">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className={item.href === active ? "active" : ""} aria-current={item.href === active ? "page" : undefined}>
          <Icon name={item.icon} />
          <span>{item.label}</span>
          {!!item.count && <em className="nav-count">{item.count}</em>}
        </Link>
      ))}
    </nav>
  );
}

/** A submit button that asks for confirmation first, for deletes and other changes that are hard to undo. */
export function ConfirmButton({ message, className, children, name, value }: {
  message: string; className?: string; children: React.ReactNode; name?: string; value?: string;
}) {
  return (
    <button type="submit" className={className} name={name} value={value} onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }}>
      {children}
    </button>
  );
}
