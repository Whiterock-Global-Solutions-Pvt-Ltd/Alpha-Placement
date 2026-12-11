import "server-only";
import { cookies, headers } from "next/headers";

/* =====================================================================
   DJANGO API CLIENT
   Every read and write goes to the Django backend (backend/ folder).
   Runs on the Next.js server only: the browser never sees the API
   address or the session token, which lives in an httpOnly cookie.
   ===================================================================== */

export const SESSION_COOKIE = "ap_session";
const BASE = (process.env.API_URL || "http://localhost:8000/api/v1").replace(/\/+$/, "");

/** The first readable message in a Django REST Framework error body. */
export function firstMessage(data: unknown): string {
  if (!data) return "";
  if (typeof data === "string") return data;
  if (Array.isArray(data)) return firstMessage(data[0]);
  if (typeof data === "object") {
    const o = data as Record<string, unknown>;
    if (o.detail) return firstMessage(o.detail);
    if (o.non_field_errors) return firstMessage(o.non_field_errors);
    for (const value of Object.values(o)) {
      const m = firstMessage(value);
      if (m) return m;
    }
  }
  return "";
}

export class ApiError extends Error {
  constructor(public status: number, public data: unknown) {
    super(firstMessage(data) || (status >= 500 ? "Something went wrong. Please try again." : `Request failed (${status})`));
  }
}

type Query = Record<string, string | number | boolean | undefined | null>;
type Options = {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  query?: Query;
  /** Cache the answer for this many seconds (public data only; sends no cookie). */
  revalidate?: number;
};

export async function api<T>(path: string, opts: Options = {}): Promise<T> {
  const url = new URL(BASE + path);
  for (const [k, v] of Object.entries(opts.query ?? {})) {
    if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
  }

  const h: Record<string, string> = { Accept: "application/json" };
  const cached = opts.revalidate !== undefined;
  if (!cached) {
    // Per-visitor request: send the session and the visitor's address (for Django's rate limits).
    const token = (await cookies()).get(SESSION_COOKIE)?.value;
    if (token) h.Authorization = `Token ${token}`;
    const hd = await headers();
    const ip = hd.get("x-forwarded-for")?.split(",")[0]?.trim() || hd.get("x-real-ip");
    if (ip) h["X-Forwarded-For"] = ip;
  }
  let body: BodyInit | undefined;
  if (opts.body instanceof FormData) body = opts.body;
  else if (opts.body !== undefined) {
    body = JSON.stringify(opts.body);
    h["Content-Type"] = "application/json";
  }

  let res: Response;
  try {
    res = await fetch(url, {
      method: opts.method ?? "GET",
      headers: h,
      body,
      ...(cached ? { next: { revalidate: opts.revalidate } } : { cache: "no-store" as const }),
      signal: AbortSignal.timeout(15_000),
    });
  } catch (e) {
    console.error(`API ${opts.method ?? "GET"} ${path} failed:`, e);
    throw new ApiError(503, { detail: "The service is temporarily unavailable. Please try again shortly." });
  }
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, data);
  return data as T;
}

/** A file from the API, fetched with the visitor's session (for download routes): the raw response. */
export async function apiFile(path: string): Promise<Response> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return fetch(BASE + path, {
    headers: token ? { Authorization: `Token ${token}` } : {},
    cache: "no-store",
    signal: AbortSignal.timeout(30_000),
  });
}

/** A whole list (Django pages it; we ask for up to 1000 rows). */
export async function apiList<T>(path: string, query: Query = {}): Promise<T[]> {
  const data = await api<{ results: T[] } | T[]>(path, { query: { page_size: 1000, ...query } });
  return Array.isArray(data) ? data : data.results;
}

/** One record, or undefined if it does not exist (or this user may not see it). */
export async function apiOne<T>(path: string): Promise<T | undefined> {
  try {
    return await api<T>(path);
  } catch (e) {
    if (e instanceof ApiError && (e.status === 404 || e.status === 403)) return undefined;
    throw e;
  }
}
