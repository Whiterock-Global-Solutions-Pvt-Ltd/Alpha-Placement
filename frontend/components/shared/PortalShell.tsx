import Image from "next/image";
import Link from "next/link";
import { logout } from "@/actions/auth";
import type { SessionUser } from "@/lib/auth";
import { STATUS_LABEL } from "@/lib/constants";
import PortalNav, { type NavItem } from "./PortalNav";

/* The frame around every logged-in page: a sidebar menu on the left, the page on the right.
   Used by the employee portal, the employer portal and the admin area. */

const AREA = { employee: "Employee portal", employer: "Employer portal", admin: "Admin panel" } as const;

export default function PortalShell({ user, nav, children }: { user: SessionUser; nav: NavItem[]; children: React.ReactNode }) {
  return (
    <div className={`portal portal-${user.role}`}>
      <aside className="portal-side">
        <Link href="/" className="portal-brand" aria-label="Alpha Placement website">
          <Image src="/assets/logo.png" alt="Alpha Placement" width={912} height={436} priority />
        </Link>
        <p className="portal-area">{AREA[user.role]}</p>
        <PortalNav items={nav} />
        <div className="portal-user">
          <span className="portal-avatar" aria-hidden="true">{user.name.trim().charAt(0).toUpperCase()}</span>
          <span className="portal-who">
            <b>{user.name}</b>
            <small>{user.email}</small>
          </span>
          <form action={logout}>
            <button type="submit" className="portal-logout">Log out</button>
          </form>
        </div>
      </aside>
      <main className="portal-main">{children}</main>
    </div>
  );
}

/** Title row at the top of each portal page, with optional buttons on the right. */
/** compact: back link, title and sub on one line, for long forms that should fit on one screen. */
export function PageHead({ title, sub, children, compact, back }: {
  title: string; sub?: React.ReactNode; children?: React.ReactNode; compact?: boolean; back?: { href: string; label: string };
}) {
  return (
    <div className={compact ? "page-head page-head-compact" : "page-head"}>
      <div>
        {back && <Link href={back.href} className="page-head-back">← {back.label}</Link>}
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {children && <div className="page-head-actions">{children}</div>}
    </div>
  );
}

/** Coloured pill for job, application, enquiry and account statuses. */
export function Badge({ status, label }: { status: string; label?: string }) {
  return <span className={`badge badge-${status}`}>{label ?? STATUS_LABEL[status] ?? status}</span>;
}

export function StatCard({ label, value, href }: { label: string; value: React.ReactNode; href?: string }) {
  const body = <><span>{label}</span><strong>{value}</strong></>;
  return href ? <Link href={href} className="stat">{body}</Link> : <div className="stat">{body}</div>;
}
