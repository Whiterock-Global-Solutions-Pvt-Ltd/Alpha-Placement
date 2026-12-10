import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthPage from "@/components/shared/AuthPage";
import { LoginForm } from "@/components/shared/form-kit";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Employee Log In | Alpha Placement", robots: { index: false } };

export default async function EmployeeLoginPage() {
  if ((await getCurrentUser())?.role === "employee") redirect("/employee");
  return (
    <AuthPage who="employee" mode="login" title="Employee log in" sub="Log in to see vacancies and follow your applications.">
      <LoginForm role="employee" />
    </AuthPage>
  );
}
