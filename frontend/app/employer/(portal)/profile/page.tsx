import { PageHead } from "@/components/shared/PortalShell";
import { PasswordForm } from "@/components/shared/form-kit";
import { EmployerProfileForm } from "@/components/employer/forms";
import { requireUser } from "@/lib/auth";
import { getMyEmployer } from "@/lib/data/employers";

export default async function EmployerProfile({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const user = await requireUser("employer");
  const me = await getMyEmployer();
  const withPassword = user.has_password;
  const { welcome } = await searchParams;

  return (
    <>
      <PageHead title="Company profile" sub={`Logged in as ${me.email}.`} />
      {(welcome === "google" || !me.company) && (
        <p className="notice notice-ok">
          {welcome === "google" ? `Welcome, ${me.name.split(" ")[0]}! Your account was created with Google. ` : ""}
          Please add your company name, country and phone number before you post vacancies.
        </p>
      )}
      <section className="panel"><EmployerProfileForm values={me} /></section>
      <section className="panel">
        <h2>{withPassword ? "Change password" : "Set a password"}</h2>
        {!withPassword && <p className="muted">You sign in with Google. Set a password if you also want to log in with your email.</p>}
        <PasswordForm hasPassword={withPassword} />
      </section>
    </>
  );
}
