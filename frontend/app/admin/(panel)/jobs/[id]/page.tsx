import Link from "next/link";
import { notFound } from "next/navigation";
import { removeJob } from "@/actions/admin";
import { Badge, PageHead } from "@/components/shared/PortalShell";
import { ConfirmButton } from "@/components/shared/PortalNav";
import { AdminJobForm } from "@/components/admin/forms";
import ApplicationTable from "@/components/admin/ApplicationTable";
import { requireUser } from "@/lib/auth";
import { listApplications } from "@/lib/data/applications";
import { listEmployers } from "@/lib/data/employers";
import { getJob } from "@/lib/data/jobs";
import { formatDate } from "@/lib/format";

export default async function EditJob({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("admin");
  const job = await getJob(Number((await params).id));
  if (!job) notFound();
  const employers = (await listEmployers()).map((e) => ({ id: e.id, company: e.company }));

  return (
    <>
      <p className="back-link"><Link href="/admin/jobs">← All jobs</Link></p>
      <PageHead title={job.title} sub={<>Created {formatDate(job.created_at)} · <Badge status={job.status} /> {job.company && <>· posted by <Link href={`/admin/employers/${job.employer_id}`}>{job.company}</Link></>}</>}>
        <Link href={`/admin/messages/new?job=${job.id}`} className="btn btn-ghost btn-sm">Send this job to people</Link>
        <form action={removeJob}>
          <input type="hidden" name="id" value={job.id} />
          <ConfirmButton message="Delete this job and all its applications? This cannot be undone." className="btn btn-danger btn-sm">Delete job</ConfirmButton>
        </form>
      </PageHead>
      <section className="panel">
        <AdminJobForm values={{ ...job, employer_id: job.employer_id ?? "" }} employers={employers} />
      </section>
      <section className="panel">
        <h2>Applications for this job <span className="count">{job.applicants}</span></h2>
        <ApplicationTable apps={await listApplications({ jobId: job.id })} hide="job" />
      </section>
    </>
  );
}
