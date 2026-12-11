/* "Continue with Google" for the employee and employer log-in and sign-up pages. A plain link to
   /api/auth/google?role=..., which hands over to Google and comes back to /api/auth/google/callback. */

type Role = "employee" | "employer";

const ERRORS: Record<string, string> = {
  google_off: "Google sign-in is not set up yet. Please use your email and password.",
  google_cancelled: "Google sign-in was cancelled.",
  google_failed: "Google sign-in did not work. Please try again.",
  google_unverified: "Your Google email address is not verified. Please verify it with Google or register with email.",
  suspended: "This account is suspended. Please contact us.",
};

const OTHER_ROLE: Record<Role, string> = {
  employee: "This email belongs to an employer or staff account. Please log in on the employer page or with your password.",
  employer: "This email belongs to an employee or staff account. Please log in on the employee page or with your password.",
};

export function googleError(code: string | undefined, role: Role) {
  if (!code) return undefined;
  return code === "other_role" ? OTHER_ROLE[role] : ERRORS[code];
}

export default function GoogleButton({ mode, role }: { mode: "login" | "register"; role: Role }) {
  return (
    <div className="oauth">
      <a href={`/api/auth/google?role=${role}&mode=${mode}`} className="btn-google">
        <svg viewBox="0 0 48 48" aria-hidden="true" width="20" height="20">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
        </svg>
        {mode === "login" ? "Log in with Google" : "Sign up with Google"}
      </a>
      {mode === "register" && (
        <p className="oauth-note">
          {role === "employee"
            ? "By continuing with Google you agree that Alpha Placement may store your details to provide recruitment and visa advice."
            : "By continuing with Google you agree that Alpha Placement may store your details to provide recruitment services. You will add your company details next."}
        </p>
      )}
      <p className="oauth-or"><span>or use your email</span></p>
    </div>
  );
}
