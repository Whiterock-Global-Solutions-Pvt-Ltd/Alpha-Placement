import { NextResponse, type NextRequest } from "next/server";
import { createSession } from "@/lib/auth";
import { transaction } from "@/lib/db";
import { createEmployee } from "@/lib/data/employees";
import { findUserByEmail, findUserByGoogleId, linkGoogleAccount } from "@/lib/data/users";
import { finishGoogleLogin, googleEnabled, siteOrigin } from "@/lib/google";

/* Step 2 of "Continue with Google": Google sends the browser back here with a one-time code.
   - Google account already linked, or an employee with the same email: log in (and link).
   - Email used by an employer or admin account: refused; they log in with their password.
   - New email: create an employee account, then ask for the missing profile details. */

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

  let profile;
  try {
    profile = await finishGoogleLogin(origin, code, saved.verifier);
  } catch (e) {
    console.error("Google sign-in failed:", e);
    return fail("google_failed");
  }
  if (!profile.email_verified) return fail("google_unverified");

  let userId: number;
  let isNew = false;
  const linked = findUserByGoogleId(profile.sub);
  const byEmail = linked ? undefined : findUserByEmail(profile.email);
  const existing = linked ?? byEmail;

  if (existing) {
    if (existing.role !== "employee") return fail("other_role");
    if (existing.status !== "active") return fail("suspended");
    if (!linked) linkGoogleAccount(existing.id, profile.sub);
    userId = existing.id;
  } else {
    try {
      userId = transaction(() => {
        const id = createEmployee(profile.email, "", {
          name: profile.name.slice(0, 120), phone: "", current_country: "", occupation: "", industry: "",
          experience_years: 0, qualification: "", languages: "", preferred_country: "", about: "",
        });
        linkGoogleAccount(id, profile.sub);
        return id;
      });
      isNew = true;
    } catch (e) {
      console.error("Google sign-up failed:", e);
      return fail("google_failed");
    }
  }

  await createSession(userId);
  const res = NextResponse.redirect(`${origin}${isNew ? "/employee/profile?welcome=google" : "/employee"}`);
  res.cookies.delete({ name: OAUTH_COOKIE, path: "/api/auth/google" });
  return res;
}
