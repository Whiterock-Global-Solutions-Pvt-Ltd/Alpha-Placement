import Link from "next/link";
import RowLink from "@/components/shared/RowLink";
import { changeJobStatus } from "@/actions/admin";
import { Badge, PageHead } from "@/components/shared/PortalShell";
import FilterBar from "@/components/shared/FilterBar";
import StatusButtons from "@/components/admin/StatusButtons";
import { requireUser } from "@/lib/auth";
import { JOB_STATUSES } from "@/lib/constants";
import { listJobs } from "@/lib/data/jobs";
import { formatDate, param } from "@/lib/format";
import { INDUSTRY_NAMES } from "@/data/industries";

export default async function AdminJobs({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireUser("admin");
  const sp = await searchParams;
  const f = { q: param(sp, "q"), status: param(sp, "status"), industry: param(sp, "industry") };
  const jobs = await listJobs(f);

  return (
    <>
      <PageHead title="Jobs" sub="Create, publish and close jobs. Vacancies posted by employers arrive here as “Awaiting review”.">
        <Link href="/admin/jobs/new" className="btn btn-primary btn-sm">Add a job</Link>
      </PageHead>
      {param(sp, "saved") && <p className="notice notice-ok">Job saved.</p>}
      <FilterBar
        path="/admin/jobs"
        q={f.q}
        placeholder="Title, location or employer"
        filters={[
          { name: "status", label: "Status", options: JOB_STATUSES, value: f.status, statusLabels: true },
          { name: "industry", label: "Industry", options: INDUSTRY_NAMES, value: f.industry },
        ]}
      />
      <section className="panel">
        <p className="result-count">{jobs.length} {jobs.length === 1 ? "job" : "jobs"}</p>
        {jobs.length ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Job</th><th>Industry</th><th>Employer</th><th>Applicants</th><th>Updated</th><th>Status</th><th>Quick action</th></tr></thead>
              <tbody>
                {jobs.map((j) => (
                  <RowLink key={j.id} href={`/admin/jobs/${j.id}`}>
                    <td><Link href={`/admin/jobs/${j.id}`}>{j.title}</Link><small>{j.location || j.country}</small></td>
                    <td>{j.industry}</td>
                    <td>{j.company ?? "—"}</td>
                    <td>{j.applicants}</td>
                    <td>{formatDate(j.updated_at)}</td>
                    <td><Badge status={j.status} /></td>
                    <td>
                      <StatusButtons action={changeJobStatus} id={j.id} current={j.status} options={
                        j.status === "published" ? [{ value: "closed", label: "Close" }] : [{ value: "published", label: "Publish" }]
                      } />
                    </td>
                  </RowLink>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="empty">No jobs match these filters.</p>}
      </section>
    </>
  );
}
