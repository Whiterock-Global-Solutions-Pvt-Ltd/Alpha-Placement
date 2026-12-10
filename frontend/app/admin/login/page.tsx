import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthPage from "@/components/shared/AuthPage";
import { LoginForm } from "@/components/shared/form-kit";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin Log In | Alpha Placement", robots: { index: false, follow: false } };

export default async function AdminLoginPage() {
  if ((await getCurrentUser())?.role === "admin") redirect("/admin");
  return (
    <AuthPage who="admin" mode="login" title="Admin log in" sub="Staff access only.">
      <LoginForm role="admin" />
    </AuthPage>
  );
}
