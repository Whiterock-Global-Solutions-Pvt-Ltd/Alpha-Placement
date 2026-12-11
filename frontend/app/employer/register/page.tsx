import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthPage from "@/components/shared/AuthPage";
import { EmployerRegisterForm } from "@/components/employer/forms";
import GoogleButton from "@/components/shared/GoogleButton";
import { getCurrentUser } from "@/lib/auth";
import { googleEnabled } from "@/lib/google";

const SUB = "Tell us about your company. You can post vacancies as soon as you are registered.";

export const metadata: Metadata = { title: "Employer Registration | Alpha Placement", description: SUB };

export default async function EmployerRegisterPage() {
  if ((await getCurrentUser())?.role === "employer") redirect("/employer");
  return (
    <AuthPage who="employer" mode="register" title="Create your employer account" sub={SUB}>
      {googleEnabled() && <GoogleButton mode="register" role="employer" />}
      <EmployerRegisterForm />
    </AuthPage>
  );
}
