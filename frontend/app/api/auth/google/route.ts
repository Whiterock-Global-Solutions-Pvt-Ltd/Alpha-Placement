import { NextResponse, type NextRequest } from "next/server";
import { googleEnabled, googleRole, siteOrigin, startGoogleLogin } from "@/lib/google";

/* Step 1 of "Continue with Google" (employees and employers): send the browser to Google.
   ?role=employee|employer picks the portal; ?mode=register also shows Google's consent screen. The role, state and PKCE verifier are kept in a
   short-lived httpOnly cookie for step 2. */

const OAUTH_COOKIE = "ap_google"; // also used in callback/route.ts

export async function GET(request: NextRequest) {
  const origin = siteOrigin(request.nextUrl.origin);
  const role = googleRole(request.nextUrl.searchParams.get("role"));
  if (!googleEnabled()) return NextResponse.redirect(`${origin}/${role}/login?error=google_off`);

  const signUp = request.nextUrl.searchParams.get("mode") === "register";
  const { url, state, verifier } = startGoogleLogin(origin, signUp);
  const res = NextResponse.redirect(url);
  res.cookies.set(OAUTH_COOKIE, JSON.stringify({ state, verifier, role }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax", // the cookie must come back when Google redirects to us
    path: "/api/auth/google",
    maxAge: 10 * 60,
  });
  return res;
}
