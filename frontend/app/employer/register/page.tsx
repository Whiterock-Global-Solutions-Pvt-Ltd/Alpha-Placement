import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthPage from "@/components/shared/AuthPage";
import { EmployerRegisterForm } from "@/components/employer/forms";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Employer Registration | Alpha Placement", description: "Tell us about your company. You can post vacancies as soon as you are registered." };

export default async function EmployerRegisterPage() {
  if ((await getCurrentUser())?.role === "employer") redirect("/employer");
  return (
    <AuthPage who="employer" mode="register" title="Create your employer account" sub="Tell us about your company. You can post vacancies as soon as you are registered.">
      <EmployerRegisterForm />
    </AuthPage>
  );
}
