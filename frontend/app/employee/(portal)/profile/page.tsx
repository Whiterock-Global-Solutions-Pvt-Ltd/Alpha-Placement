import { PageHead } from "@/components/shared/PortalShell";
import { PasswordForm } from "@/components/shared/form-kit";
import { EmployeeProfileForm } from "@/components/employee/forms";
import CvUpload from "@/components/employee/CvUpload";
import { requireUser } from "@/lib/auth";
import { getMyEmployee } from "@/lib/data/employees";

export default async function EmployeeProfile({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const user = await requireUser("employee");
  const me = await getMyEmployee();
  const withPassword = user.has_password;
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
      <section className="panel" id="cv">
        <h2>Your CV</h2>
        <CvUpload cv={me.cv} />
      </section>
      <section className="panel"><EmployeeProfileForm values={{ ...me, cv: null }} /></section>
      <section className="panel">
        <h2>{withPassword ? "Change password" : "Set a password"}</h2>
        {!withPassword && <p className="muted">You sign in with Google. Set a password if you also want to log in with your email.</p>}
        <PasswordForm hasPassword={withPassword} />
      </section>
    </>
  );
}
