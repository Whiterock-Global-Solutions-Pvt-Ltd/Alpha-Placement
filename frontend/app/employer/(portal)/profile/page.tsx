import { PageHead } from "@/components/shared/PortalShell";
import { PasswordForm } from "@/components/shared/form-kit";
import { EmployerProfileForm } from "@/components/employer/forms";
import { requireUser } from "@/lib/auth";
import { getMyEmployer } from "@/lib/data/employers";

export default async function EmployerProfile() {
  await requireUser("employer");
  const me = await getMyEmployer();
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
