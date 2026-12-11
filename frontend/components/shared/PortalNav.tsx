"use client";

import { useId, useRef } from "react";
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

/** A submit button that asks for confirmation first, for deletes and other changes that are hard to undo.
    The question shows in a site-styled popup (a modal <dialog>: Esc or Cancel closes it). On confirm the form
    is submitted with this button as the submitter, so its name/value are sent as before. */
export function ConfirmButton({ message, className, children, name, value, title = "Are you sure?", confirmLabel }: {
  message: string; className?: string; children: React.ReactNode; name?: string; value?: string;
  title?: string; /** Text of the confirm button; defaults to the button's own text, e.g. "Delete job". */ confirmLabel?: string;
}) {
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const label = confirmLabel ?? (typeof children === "string" ? children : "Confirm");

  function confirm() {
    dialog.current?.close();
    if (button.current) button.current.form?.requestSubmit(button.current);
  }

  return (
    <>
      <button
        ref={button} type="submit" className={className} name={name} value={value}
        onClick={(e) => { e.preventDefault(); dialog.current?.showModal(); }}
      >
        {children}
      </button>
      <dialog
        ref={dialog} className="confirm-dialog" aria-labelledby={titleId}
        // A click on the dimmed backdrop (outside the box) cancels.
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      >
        <div className="confirm-dialog-body">
          <span className="confirm-dialog-icon" aria-hidden="true">!</span>
          <div>
            <h2 id={titleId}>{title}</h2>
            <p>{message}</p>
          </div>
        </div>
        <div className="confirm-dialog-actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => dialog.current?.close()} autoFocus>Cancel</button>
          <button type="button" className="btn btn-danger-solid btn-sm" onClick={confirm}>{label}</button>
        </div>
      </dialog>
    </>
  );
}
