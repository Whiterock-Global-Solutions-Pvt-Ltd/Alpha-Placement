import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthPage from "@/components/shared/AuthPage";
import { LoginForm } from "@/components/shared/form-kit";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Employer Log In | Alpha Placement", robots: { index: false } };

export default async function EmployerLoginPage() {
  if ((await getCurrentUser())?.role === "employer") redirect("/employer");
  return (
    <AuthPage who="employer" mode="login" title="Employer log in" sub="Log in to manage your vacancies and candidates.">
      <LoginForm role="employer" />
    </AuthPage>
  );
}
