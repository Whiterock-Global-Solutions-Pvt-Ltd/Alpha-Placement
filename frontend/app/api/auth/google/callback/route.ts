import { NextResponse, type NextRequest } from "next/server";
import { api, ApiError } from "@/lib/api";
import { createSession } from "@/lib/auth";
import { finishGoogleLogin, googleEnabled, googleRole, siteOrigin } from "@/lib/google";

/* Step 2 of "Continue with Google": Google sends the browser back here with a one-time code.
   We swap it for an ID token and hand that, with the portal chosen in step 1, to the Django API,
   which verifies it with Google and:
   - Google account already linked, or an account of that portal with the same email: logs in (and links).
   - Email used by an account of the other portal, or an admin: refuses.
   - New email: creates an account for that portal; we then ask for the missing profile details. */

const OAUTH_COOKIE = "ap_google";

export async function GET(request: NextRequest) {
  const origin = siteOrigin(request.nextUrl.origin);

  let saved: { state?: string; verifier?: string; role?: string } = {};
  try {
    saved = JSON.parse(request.cookies.get(OAUTH_COOKIE)?.value ?? "{}");
  } catch { /* treated as missing */ }
  const role = googleRole(saved.role);

  const fail = (code: string) => {
    const res = NextResponse.redirect(`${origin}/${role}/login?error=${code}`);
    res.cookies.delete({ name: OAUTH_COOKIE, path: "/api/auth/google" });
    return res;
  };
  if (!googleEnabled()) return fail("google_off");

  const params = request.nextUrl.searchParams;
  if (params.get("error")) return fail("google_cancelled"); // e.g. the user pressed Cancel at Google

  const code = params.get("code");
  if (!code || !saved.state || !saved.verifier || params.get("state") !== saved.state) return fail("google_failed");

  let session: { token: string; is_new: boolean };
  try {
    const idToken = await finishGoogleLogin(origin, code, saved.verifier);
    session = await api("/auth/google/", { method: "POST", body: { id_token: idToken, role } });
  } catch (e) {
    const known = e instanceof ApiError && typeof (e.data as { code?: unknown })?.code === "string";
    if (!known) console.error("Google sign-in failed:", e);
    return fail(known ? (e.data as { code: string }).code : "google_failed");
  }

  await createSession(session.token);
  const res = NextResponse.redirect(`${origin}/${role}${session.is_new ? "/profile?welcome=google" : ""}`);
  res.cookies.delete({ name: OAUTH_COOKIE, path: "/api/auth/google" });
  return res;
}
