import "server-only";
import { createHash, randomBytes } from "node:crypto";

/* =====================================================================
   GOOGLE SIGN-IN (OAuth 2.0 authorization code flow with PKCE)
   Needs GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET (see .env.example).
   In Google Cloud Console, add this "Authorized redirect URI":
     <your site>/api/auth/google/callback
   e.g. http://localhost:3000/api/auth/google/callback
   ===================================================================== */

const AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const USERINFO_URL = "https://openidconnect.googleapis.com/v1/userinfo";

export const googleEnabled = () => !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

/** The site's own address. APP_URL wins, so it is right behind a proxy or load balancer. */
export function siteOrigin(requestOrigin: string) {
  return (process.env.APP_URL || requestOrigin).replace(/\/+$/, "");
}

const redirectUri = (origin: string) => `${origin}/api/auth/google/callback`;
const b64url = (buf: Buffer) => buf.toString("base64url");

/** Start a sign-in: the Google URL to send the browser to, and the secrets to keep in a cookie. */
export function startGoogleLogin(origin: string) {
  const state = b64url(randomBytes(24));
  const verifier = b64url(randomBytes(48));
  const challenge = b64url(createHash("sha256").update(verifier).digest());
  const url = new URL(AUTH_URL);
  url.search = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID!,
    redirect_uri: redirectUri(origin),
    response_type: "code",
    scope: "openid email profile",
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
    prompt: "select_account",
  }).toString();
  return { url: url.toString(), state, verifier };
}

export type GoogleProfile = { sub: string; email: string; email_verified: boolean; name: string };

/** Swap the one-time code from Google for the user's verified profile. Throws on any failure. */
export async function finishGoogleLogin(origin: string, code: string, verifier: string): Promise<GoogleProfile> {
  const tokenRes = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      redirect_uri: redirectUri(origin),
      grant_type: "authorization_code",
      code_verifier: verifier,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!tokenRes.ok) throw new Error(`Google token exchange failed (${tokenRes.status})`);
  const { access_token } = (await tokenRes.json()) as { access_token?: string };
  if (!access_token) throw new Error("Google returned no access token");

  const infoRes = await fetch(USERINFO_URL, { headers: { Authorization: `Bearer ${access_token}` }, signal: AbortSignal.timeout(10_000) });
  if (!infoRes.ok) throw new Error(`Google profile request failed (${infoRes.status})`);
  const info = (await infoRes.json()) as Partial<GoogleProfile>;
  if (!info.sub || !info.email) throw new Error("Google profile is missing id or email");
  return { sub: info.sub, email: info.email.toLowerCase(), email_verified: info.email_verified === true, name: info.name?.trim() || info.email.split("@")[0] };
}
