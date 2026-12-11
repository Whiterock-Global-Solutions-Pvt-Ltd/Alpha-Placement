import { PageHead } from "@/components/shared/PortalShell";
import { AdminJobForm } from "@/components/admin/forms";
import { requireUser } from "@/lib/auth";
import { listEmployers } from "@/lib/data/employers";

export default async function NewJob() {
  await requireUser("admin");
  const employers = (await listEmployers()).map((e) => ({ id: e.id, company: e.company }));
  return (
    <>
      <PageHead compact back={{ href: "/admin/jobs", label: "All jobs" }} title="Add a job" sub="Published jobs show in the employee portal and in the public Jobs page counts." />
      <section className="panel"><AdminJobForm values={{ status: "published" }} employers={employers} /></section>
    </>
  );
}
