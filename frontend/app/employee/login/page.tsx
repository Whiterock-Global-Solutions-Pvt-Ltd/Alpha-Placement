import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthPage from "@/components/shared/AuthPage";
import { LoginForm } from "@/components/shared/form-kit";
import GoogleButton, { googleError } from "@/components/shared/GoogleButton";
import { getCurrentUser } from "@/lib/auth";
import { googleEnabled } from "@/lib/google";

export const metadata: Metadata = { title: "Employee Log In | Alpha Placement", robots: { index: false } };

export default async function EmployeeLoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if ((await getCurrentUser())?.role === "employee") redirect("/employee");
  const error = googleError((await searchParams).error, "employee");
  return (
    <AuthPage who="employee" mode="login" title="Employee log in" sub="Log in to see vacancies and follow your applications.">
      {error && <p className="notice notice-error" role="alert">{error}</p>}
      {googleEnabled() && <GoogleButton mode="login" role="employee" />}
      <LoginForm role="employee" />
    </AuthPage>
  );
}
