/** Parse an API date ("2026-12-10T09:30:00Z") or an older SQLite one ("2026-12-10 09:30:00", UTC). */
function toDate(value: string) {
  const iso = /[zZ]|[+-]\d\d:?\d\d$/.test(value) ? value : value.replace(" ", "T") + "Z";
  return new Date(iso);
}

/** → "10 Dec 2026". */
export function formatDate(value: string | null | undefined) {
  if (!value) return "—";
  const d = toDate(value);
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/** → "10 Dec 2026, 09:30" (UTC). */
export function formatDateTime(value: string | null | undefined) {
  if (!value) return "—";
  const d = toDate(value);
  return Number.isNaN(d.getTime())
    ? value
    : d.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";
}

/** Read one value from Next's searchParams. */
export function param(sp: Record<string, string | string[] | undefined>, key: string) {
  const v = sp[key];
  return ((Array.isArray(v) ? v[0] : v) ?? "").trim();
}

/** Read every value of a repeated searchParam, e.g. ?to=1&to=2 or ?to=1,2. */
export function params(sp: Record<string, string | string[] | undefined>, key: string) {
  const v = sp[key];
  return (Array.isArray(v) ? v : v ? [v] : []).flatMap((s) => s.split(",")).map((s) => s.trim()).filter(Boolean);
}
