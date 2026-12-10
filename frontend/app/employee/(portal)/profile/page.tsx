import { PageHead } from "@/components/shared/PortalShell";
import { PasswordForm } from "@/components/shared/form-kit";
import { EmployeeProfileForm } from "@/components/employee/forms";
import { requireUser } from "@/lib/auth";
import { getEmployee } from "@/lib/data/employees";

export default async function EmployeeProfile() {
  const user = await requireUser("employee");
  const me = getEmployee(user.id)!;
  return (
    <>
      <PageHead title="My profile" sub={`Logged in as ${me.email}. Our team uses this profile to match you with jobs.`} />
      <section className="panel"><EmployeeProfileForm values={me} /></section>
      <section className="panel">
        <h2>Change password</h2>
        <PasswordForm />
      </section>
    </>
  );
}
