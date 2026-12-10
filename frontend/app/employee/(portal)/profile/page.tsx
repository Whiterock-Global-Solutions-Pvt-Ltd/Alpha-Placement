import { PageHead } from "@/components/shared/PortalShell";
import { PasswordForm } from "@/components/shared/form-kit";
import { EmployeeProfileForm } from "@/components/employee/forms";
import { requireUser } from "@/lib/auth";
import { getEmployee } from "@/lib/data/employees";
import { hasPassword } from "@/lib/data/users";

export default async function EmployeeProfile({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const user = await requireUser("employee");
  const me = getEmployee(user.id)!;
  const withPassword = hasPassword(user.id);
  const { welcome } = await searchParams;

  return (
    <>
      <PageHead title="My profile" sub={`Logged in as ${me.email}. Our team uses this profile to match you with jobs.`} />
      {welcome === "google" && (
        <p className="notice notice-ok">
          Welcome, {me.name.split(" ")[0]}! Your account was created with Google. Please add your phone number and
          occupation so we can match you with jobs.
        </p>
      )}
      <section className="panel"><EmployeeProfileForm values={me} /></section>
      <section className="panel">
        <h2>{withPassword ? "Change password" : "Set a password"}</h2>
        {!withPassword && <p className="muted">You sign in with Google. Set a password if you also want to log in with your email.</p>}
        <PasswordForm hasPassword={withPassword} />
      </section>
    </>
  );
}
