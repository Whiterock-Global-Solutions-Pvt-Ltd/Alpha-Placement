"use client";

import { useEffect, useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { STATUS_LABEL } from "@/lib/constants";

/* Search box and drop-downs above a list. The filters live in the URL, so a filtered list can be
   bookmarked or shared with a colleague. They apply as you go: a drop-down at once, the search box
   a moment after you stop typing (Enter or the Filter button apply it straight away). */

type Filter = { name: string; label: string; options: readonly string[]; value: string; statusLabels?: boolean };

const TYPING_DELAY = 350; // ms

export default function FilterBar({ path, q, placeholder, filters }: { path: string; q?: string; placeholder?: string; filters: Filter[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const active = !!q || filters.some((f) => f.value);

  /** Put the form's non-empty values in the URL; the server page reloads the list. */
  function apply() {
    clearTimeout(timer.current);
    if (!form.current) return;
    const query = new URLSearchParams();
    for (const [k, v] of new FormData(form.current)) {
      if (typeof v === "string" && v.trim()) query.set(k, v.trim());
    }
    const qs = query.toString();
    startTransition(() => router.replace(qs ? `${path}?${qs}` : path, { scroll: false }));
  }

  /** Empty the search box and set every drop-down back to "all". */
  function clear() {
    form.current?.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input[name], select[name]").forEach((el) => { el.value = ""; });
    apply();
  }

  return (
    <form
      ref={form}
      className="toolbar"
      role="search"
      action={path}
      aria-busy={pending}
      onSubmit={(e) => { e.preventDefault(); apply(); }}
    >
      {placeholder !== undefined && (
        <input
          type="search" name="q" defaultValue={q} placeholder={placeholder} aria-label="Search"
          onChange={() => { clearTimeout(timer.current); timer.current = setTimeout(apply, TYPING_DELAY); }}
        />
      )}
      {filters.map((f) => (
        <select key={f.name} name={f.name} defaultValue={f.value} aria-label={f.label} onChange={apply}>
          <option value="">{f.label}: all</option>
          {f.options.map((o) => <option key={o} value={o}>{f.statusLabels ? STATUS_LABEL[o] ?? o : o}</option>)}
        </select>
      ))}
      <button type="submit" className="btn btn-primary btn-sm" disabled={pending}>{pending ? "Filtering…" : "Filter"}</button>
      {active && (
        <a
          href={path}
          className="toolbar-reset"
          onClick={(e) => { e.preventDefault(); clear(); }}
        >
          Clear
        </a>
      )}
    </form>
  );
}
