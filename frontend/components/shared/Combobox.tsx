"use client";

import { useId, useMemo, useRef, useState } from "react";

/* A text box with a searchable, grouped drop-down list (used for country and currency).
   Type to filter the list, pick with a click or the arrow keys + Enter, or keep typing a value that is
   not listed: whatever is in the box is sent, as a plain <input name=…>. An accessible combobox
   (role="combobox" + listbox). It may sit inside a <label>. */

export type ComboOption = { value: string; /** shown in the list; defaults to value */ label?: string };
export type ComboGroup = { label: string; options: ComboOption[] };

export default function Combobox({ name, groups, defaultValue = "", required, placeholder, resolve, emptyText }: {
  name: string;
  groups: ComboGroup[];
  defaultValue?: string;
  required?: boolean;
  placeholder?: string;
  /** Tidies typed text when leaving the box, e.g. "euro" → "EUR". */
  resolve?: (typed: string) => string;
  /** Line shown when nothing matches. */
  emptyText?: (typed: string) => string;
}) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1); // index into `flat`
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();

  // The whole list when the box is empty or holds an exact entry; otherwise only matches.
  const query = value.trim().toLowerCase();
  const shown = useMemo(() => {
    const text = (o: ComboOption) => `${o.value} ${o.label ?? ""}`.toLowerCase();
    const exact = groups.some((g) => g.options.some((o) => o.value.toLowerCase() === query));
    if (!query || exact) return groups;
    return groups
      .map((g) => ({ ...g, options: g.options.filter((o) => text(o).includes(query)) }))
      .filter((g) => g.options.length);
  }, [groups, query]);
  const flat = shown.flatMap((g) => g.options);

  function choose(option: ComboOption) {
    setValue(option.value);
    setOpen(false);
    setActive(-1);
  }

  function move(step: number) {
    if (!open) { setOpen(true); return; }
    if (!flat.length) return;
    const next = (active + step + flat.length) % flat.length;
    setActive(next);
    list.current?.querySelector(`#${CSS.escape(`${id}-${next}`)}`)?.scrollIntoView({ block: "nearest" });
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter" && open && active >= 0) { e.preventDefault(); choose(flat[active]); }
    else if (e.key === "Escape" && open) { e.preventDefault(); setOpen(false); }
  }

  let index = -1;
  return (
    <div
      className="combo"
      onBlur={(e) => {
        if (e.currentTarget.contains(e.relatedTarget)) return;
        setOpen(false);
        if (resolve) setValue((v) => resolve(v));
      }}
    >
      <input
        ref={input} name={name} value={value} required={required} placeholder={placeholder} autoComplete="off"
        role="combobox" aria-expanded={open} aria-controls={`${id}-list`} aria-autocomplete="list"
        aria-activedescendant={open && active >= 0 ? `${id}-${active}` : undefined}
        onChange={(e) => { setValue(e.target.value); setOpen(true); setActive(-1); }}
        onFocus={() => setOpen(true)}
        onClick={() => setOpen(true)}
        onKeyDown={onKeyDown}
      />
      <button
        type="button" className="combo-toggle" tabIndex={-1} aria-label="Show the list"
        onMouseDown={(e) => e.preventDefault()} // keep focus in the input
        onClick={() => { setOpen((o) => !o); input.current?.focus(); }}
      >▾</button>
      {open && (
        <ul ref={list} id={`${id}-list`} className="combo-list" role="listbox">
          {flat.length === 0 && <li className="combo-empty">{emptyText ? emptyText(value.trim()) : "No matches."}</li>}
          {shown.map((g) => (
            <li key={g.label} role="presentation">
              <span className="combo-group">{g.label}</span>
              <ul role="group" aria-label={g.label}>
                {g.options.map((o) => {
                  index += 1;
                  const i = index;
                  return (
                    <li
                      key={o.value} id={`${id}-${i}`} role="option" aria-selected={o.value === value}
                      className={`combo-option${i === active ? " active" : ""}${o.value === value ? " selected" : ""}`}
                      onMouseDown={(e) => e.preventDefault()} // keep focus so the list does not close first
                      // preventDefault: inside a <label>, the label's own click would re-open the list.
                      onClick={(e) => { e.preventDefault(); choose(o); }}
                      onMouseEnter={() => setActive(i)}
                    >
                      {o.label ?? o.value}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
