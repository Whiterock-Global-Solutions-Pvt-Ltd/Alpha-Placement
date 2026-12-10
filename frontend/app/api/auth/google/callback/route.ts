import { NextResponse, type NextRequest } from "next/server";
import { api, ApiError } from "@/lib/api";
import { createSession } from "@/lib/auth";
import { finishGoogleLogin, googleEnabled, siteOrigin } from "@/lib/google";

/* Step 2 of "Continue with Google": Google sends the browser back here with a one-time code.
   We swap it for an ID token and hand that to the Django API, which verifies it with Google and:
   - Google account already linked, or an employee with the same email: logs in (and links).
   - Email used by an employer or admin account: refuses; they log in with their password.
   - New email: creates an employee account; we then ask for the missing profile details. */

const OAUTH_COOKIE = "ap_google";

export async function GET(request: NextRequest) {
  const origin = siteOrigin(request.nextUrl.origin);
  const fail = (code: string) => {
    const res = NextResponse.redirect(`${origin}/employee/login?error=${code}`);
    res.cookies.delete({ name: OAUTH_COOKIE, path: "/api/auth/google" });
    return res;
  };
  if (!googleEnabled()) return fail("google_off");

  const params = request.nextUrl.searchParams;
  if (params.get("error")) return fail("google_cancelled"); // e.g. the user pressed Cancel at Google

  let saved: { state?: string; verifier?: string } = {};
  try {
    saved = JSON.parse(request.cookies.get(OAUTH_COOKIE)?.value ?? "{}");
  } catch { /* treated as missing */ }
  const code = params.get("code");
  if (!code || !saved.state || !saved.verifier || params.get("state") !== saved.state) return fail("google_failed");

  let session: { token: string; is_new: boolean };
  try {
    const idToken = await finishGoogleLogin(origin, code, saved.verifier);
    session = await api("/auth/google/", { method: "POST", body: { id_token: idToken } });
  } catch (e) {
    const known = e instanceof ApiError && typeof (e.data as { code?: unknown })?.code === "string";
    if (!known) console.error("Google sign-in failed:", e);
    return fail(known ? (e.data as { code: string }).code : "google_failed");
  }

  await createSession(session.token);
  const res = NextResponse.redirect(`${origin}${session.is_new ? "/employee/profile?welcome=google" : "/employee"}`);
  res.cookies.delete({ name: OAUTH_COOKIE, path: "/api/auth/google" });
  return res;
}
