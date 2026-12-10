import { NextResponse, type NextRequest } from "next/server";
import { googleEnabled, siteOrigin, startGoogleLogin } from "@/lib/google";

/* Step 1 of "Continue with Google" (employees only): send the browser to Google.
   The state and PKCE verifier are kept in a short-lived httpOnly cookie for step 2. */

const OAUTH_COOKIE = "ap_google"; // also used in callback/route.ts

export async function GET(request: NextRequest) {
  const origin = siteOrigin(request.nextUrl.origin);
  if (!googleEnabled()) return NextResponse.redirect(`${origin}/employee/login?error=google_off`);

  const { url, state, verifier } = startGoogleLogin(origin);
  const res = NextResponse.redirect(url);
  res.cookies.set(OAUTH_COOKIE, JSON.stringify({ state, verifier }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax", // the cookie must come back when Google redirects to us
    path: "/api/auth/google",
    maxAge: 10 * 60,
  });
  return res;
}
