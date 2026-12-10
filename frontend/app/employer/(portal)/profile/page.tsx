import { PageHead } from "@/components/shared/PortalShell";
import { PasswordForm } from "@/components/shared/form-kit";
import { EmployerProfileForm } from "@/components/employer/forms";
import { requireUser } from "@/lib/auth";
import { getEmployer } from "@/lib/data/employers";

export default async function EmployerProfile() {
  const user = await requireUser("employer");
  const me = getEmployer(user.id)!;
  return (
    <>
      <PageHead title="Company profile" sub={`Logged in as ${me.email}.`} />
      <section className="panel"><EmployerProfileForm values={me} /></section>
      <section className="panel">
        <h2>Change password</h2>
        <PasswordForm />
      </section>
    </>
  );
}
