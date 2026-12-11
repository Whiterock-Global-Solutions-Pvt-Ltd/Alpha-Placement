import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthPage from "@/components/shared/AuthPage";
import { LoginForm } from "@/components/shared/form-kit";
import GoogleButton, { googleError } from "@/components/shared/GoogleButton";
import { getCurrentUser } from "@/lib/auth";
import { googleEnabled } from "@/lib/google";

export const metadata: Metadata = { title: "Employer Log In | Alpha Placement", robots: { index: false } };

export default async function EmployerLoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if ((await getCurrentUser())?.role === "employer") redirect("/employer");
  const error = googleError((await searchParams).error, "employer");
  return (
    <AuthPage who="employer" mode="login" title="Employer log in" sub="Log in to manage your vacancies and candidates.">
      {error && <p className="notice notice-error" role="alert">{error}</p>}
      {googleEnabled() && <GoogleButton mode="login" role="employer" />}
      <LoginForm role="employer" />
    </AuthPage>
  );
}
