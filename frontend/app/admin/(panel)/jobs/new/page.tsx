import Link from "next/link";
import { PageHead } from "@/components/shared/PortalShell";
import { AdminJobForm } from "@/components/admin/forms";
import { requireUser } from "@/lib/auth";
import { listEmployers } from "@/lib/data/employers";

export default async function NewJob() {
  await requireUser("admin");
  const employers = (await listEmployers()).map((e) => ({ id: e.id, company: e.company }));
  return (
    <>
      <p className="back-link"><Link href="/admin/jobs">← All jobs</Link></p>
      <PageHead title="Add a job" sub="Published jobs appear in the employee portal and in the industry counts on the public Jobs page." />
      <section className="panel"><AdminJobForm values={{ status: "published" }} employers={employers} /></section>
    </>
  );
}
