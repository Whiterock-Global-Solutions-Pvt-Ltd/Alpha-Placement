import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, PageHead } from "@/components/shared/PortalShell";
import { ApplyForm } from "@/components/employee/forms";
import { JobMeta } from "@/components/employee/JobTile";
import JobFlyer from "@/components/employee/JobFlyer";
import { requireUser } from "@/lib/auth";
import { listMyApplications } from "@/lib/data/applications";
import { getOpenJob } from "@/lib/data/jobs";
import { formatDate } from "@/lib/format";

export default async function EmployeeJob({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("employee");
  const job = await getOpenJob(Number((await params).id));
  const application = job ? (await listMyApplications({ jobId: job.id }))[0] : undefined;
  // Employees can see a closed job they applied for, but no other unpublished job.
  if (!job || (job.status !== "published" && !application)) notFound();
  const canApply = job.status === "published" && (!application || application.status === "withdrawn");

  return (
    <>
      <p className="back-link"><Link href="/employee/jobs">← All jobs</Link></p>
      <PageHead title={job.title} sub={`${job.industry} · ${job.location || job.country}`} />
      <div className="detail-grid">
        <section className="panel">
          {job.image && <JobFlyer src={job.image} alt={`${job.title}: photo or flyer`} />}
          <JobMeta job={job} full />
          <h2>About the job</h2>
          <p className="prewrap">{job.description}</p>
          {job.requirements && (
            <>
              <h2>Requirements</h2>
              <ul className="req-list">{job.requirements.split("\n").filter(Boolean).map((r) => <li key={r}>{r}</li>)}</ul>
            </>
          )}
          <p className="fine-print">Posted {formatDate(job.created_at)}. Visa decisions are made by the authorities; meeting the requirements does not guarantee a permit.</p>
        </section>
        <aside className="panel">
          {canApply ? (
            <>
              <h2>Apply</h2>
              <ApplyForm jobId={job.id} />
            </>
          ) : application ? (
            <>
              <h2>Your application</h2>
              <p><Badge status={application.status} /></p>
              <p>Sent {formatDate(application.created_at)}. We will contact you about the next step.</p>
              <Link href="/employee/applications" className="link-arrow">My applications</Link>
              <p><Link href={`/employee/messages/new?job=${job.id}`} className="link-arrow">Ask us about this job</Link></p>
            </>
          ) : (
            <p>This job is closed.</p>
          )}
        </aside>
      </div>
    </>
  );
}
