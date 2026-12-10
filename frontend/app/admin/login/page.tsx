import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthPage from "@/components/shared/AuthPage";
import { AdminSetupForm, LoginForm } from "@/components/shared/form-kit";
import { api } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin Log In | Alpha Placement", robots: { index: false, follow: false } };

type Setup = { needed: boolean; key_required: boolean; enabled: boolean };

/** Asks Django whether an admin account exists yet. If the API cannot be reached, show the normal log-in. */
async function setupState(): Promise<Setup> {
  try {
    return await api<Setup>("/auth/admin-setup/");
  } catch {
    return { needed: false, key_required: true, enabled: false };
  }
}

export default async function AdminLoginPage() {
  if ((await getCurrentUser())?.role === "admin") redirect("/admin");
  const setup = await setupState();

  // First visit only: no admin yet, so create one. Once it exists this form never shows again.
  if (setup.needed && setup.enabled) {
    return (
      <AuthPage who="admin" mode="register" title="Create the admin account" sub="No admin account exists yet. This form appears only once.">
        <AdminSetupForm keyRequired={setup.key_required} />
      </AuthPage>
    );
  }

  return (
    <AuthPage who="admin" mode="login" title="Admin log in" sub="Staff access only.">
      {setup.needed && (
        <p className="notice notice-error" role="alert">
          No admin account exists yet. Set ADMIN_SETUP_KEY in the backend .env file, then reload this page.
        </p>
      )}
      <LoginForm role="admin" />
    </AuthPage>
  );
}
