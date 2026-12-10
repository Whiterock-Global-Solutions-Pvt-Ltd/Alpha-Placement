import { PageHead } from "@/components/shared/PortalShell";
import { PasswordForm } from "@/components/shared/form-kit";
import { requireUser } from "@/lib/auth";

export default async function AdminAccount() {
  const user = await requireUser("admin");
  return (
    <>
      <PageHead title="My account" sub={`Logged in as ${user.email}.`} />
      <section className="panel">
        <h2>Change password</h2>
        <PasswordForm />
      </section>
    </>
  );
}
