"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import type { NavItem } from "./PortalNav";

export type NavGroup = { title?: string; items: NavItem[] };

/* The grouped menu in the account card of the employee and employer portals. */
export default function AccountNav({ groups }: { groups: NavGroup[] }) {
  const path = usePathname();
  // The longest matching link wins, so "Post a vacancy" is active on its page instead of "My vacancies".
  const active = groups
    .flatMap((g) => g.items)
    .filter((i) => path === i.href || path.startsWith(i.href + "/"))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <nav className="account-nav" aria-label="Your account">
      {groups.map((g, n) => (
        <div className="account-group" key={g.title ?? n}>
          {g.title && <h3>{g.title}</h3>}
          {g.items.map((item) => (
            <Link key={item.href} href={item.href} className={item.href === active ? "active" : undefined} aria-current={item.href === active ? "page" : undefined}>
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {!!item.count && <em className="nav-count">{item.count}</em>}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}
