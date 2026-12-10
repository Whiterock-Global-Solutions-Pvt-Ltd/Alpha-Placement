import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthPage from "@/components/shared/AuthPage";
import { EmployeeRegisterForm } from "@/components/employee/forms";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Employee Registration | Alpha Placement", description: "Free to register. Tell us about your skills so we can match you with the right jobs." };

export default async function EmployeeRegisterPage() {
  if ((await getCurrentUser())?.role === "employee") redirect("/employee");
  return (
    <AuthPage who="employee" mode="register" title="Create your employee account" sub="Free to register. Tell us about your skills so we can match you with the right jobs.">
      <EmployeeRegisterForm />
    </AuthPage>
  );
}
