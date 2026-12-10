/* Small helpers for reading and checking submitted forms on the server. */

export type FormState = { error?: string; ok?: string; fields?: Record<string, string> } | undefined;

/** A trimmed text field, cut to a maximum length. */
export function text(fd: FormData, name: string, max = 200) {
  const v = fd.get(name);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export function int(fd: FormData, name: string, min: number, max: number, fallback = min) {
  const n = Number.parseInt(text(fd, name, 12), 10);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}

/** Pick a value from a fixed list, falling back to the first entry. */
export function oneOf<T extends string>(fd: FormData, name: string, options: readonly T[]): T {
  const v = text(fd, name);
  return (options as readonly string[]).includes(v) ? (v as T) : options[0];
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/** A message if the password is too weak, otherwise null. */
export function passwordProblem(pw: string) {
  if (pw.length < 8) return "Password must be at least 8 characters.";
  if (pw.length > 200) return "Password is too long.";
  if (!/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) return "Password must contain letters and numbers.";
  return null;
}

/** What the user typed (never passwords), so a form can show it again after an error. */
export function keep(fd: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  fd.forEach((v, k) => {
    if (typeof v === "string" && !k.startsWith("$") && !/password|confirm|current/i.test(k)) out[k] = v;
  });
  return out;
}
