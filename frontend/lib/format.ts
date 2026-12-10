/** "2026-12-10 09:30:00" (UTC, from SQLite) → "10 Dec 2026". */
export function formatDate(value: string | null | undefined) {
  if (!value) return "—";
  const d = new Date(value.replace(" ", "T") + "Z");
  return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/** Read one value from Next's searchParams. */
export function param(sp: Record<string, string | string[] | undefined>, key: string) {
  const v = sp[key];
  return ((Array.isArray(v) ? v[0] : v) ?? "").trim();
}
