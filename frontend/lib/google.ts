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

export const googleEnabled = () => !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

export type GoogleRole = "employee" | "employer";

/** The portal a Google sign-in is for. Anything unexpected falls back to the employee portal. */
export const googleRole = (value: unknown): GoogleRole => (value === "employer" ? "employer" : "employee");

/** The site's own address. APP_URL wins, so it is right behind a proxy or load balancer. */
export function siteOrigin(requestOrigin: string) {
  return (process.env.APP_URL || requestOrigin).replace(/\/+$/, "");
}

const redirectUri = (origin: string) => `${origin}/api/auth/google/callback`;
const b64url = (buf: Buffer) => buf.toString("base64url");

/** Start a sign-in: the Google URL to send the browser to, and the secrets to keep in a cookie.
    signUp=true also shows Google's consent screen ("share your name and email with…"). */
export function startGoogleLogin(origin: string, signUp = false) {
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
    prompt: signUp ? "select_account consent" : "select_account",
  }).toString();
  return { url: url.toString(), state, verifier };
}

/** Swap the one-time code from Google for an ID token. The Django API verifies that token with Google
    and logs the employee or employer in (or creates the account). Throws on any failure. */
export async function finishGoogleLogin(origin: string, code: string, verifier: string): Promise<string> {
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
  const { id_token } = (await tokenRes.json()) as { id_token?: string };
  if (!id_token) throw new Error("Google returned no ID token");
  return id_token;
}
