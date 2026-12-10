import { STATUS_LABEL } from "@/lib/constants";

/* Search box and drop-downs above an admin list. A plain GET form: the filters live in the URL,
   so a filtered list can be bookmarked or shared with a colleague. */

type Filter = { name: string; label: string; options: readonly string[]; value: string; statusLabels?: boolean };

export default function FilterBar({ path, q, placeholder, filters }: { path: string; q?: string; placeholder?: string; filters: Filter[] }) {
  const active = !!q || filters.some((f) => f.value);
  return (
    <form className="toolbar" role="search" action={path}>
      {placeholder !== undefined && <input type="search" name="q" defaultValue={q} placeholder={placeholder} aria-label="Search" />}
      {filters.map((f) => (
        <select key={f.name} name={f.name} defaultValue={f.value} aria-label={f.label}>
          <option value="">{f.label}: all</option>
          {f.options.map((o) => <option key={o} value={o}>{f.statusLabels ? STATUS_LABEL[o] ?? o : o}</option>)}
        </select>
      ))}
      <button type="submit" className="btn btn-primary btn-sm">Filter</button>
      {active && <a href={path} className="toolbar-reset">Clear</a>}
    </form>
  );
}
