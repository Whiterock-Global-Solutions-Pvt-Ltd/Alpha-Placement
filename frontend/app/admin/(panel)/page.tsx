import Link from "next/link";
import { changeJobStatus } from "@/actions/admin";
import { PageHead, StatCard } from "@/components/shared/PortalShell";
import StatusButtons from "@/components/admin/StatusButtons";
import ApplicationTable from "@/components/admin/ApplicationTable";
import { requireUser } from "@/lib/auth";
import { listApplications } from "@/lib/data/applications";
import { listEnquiries } from "@/lib/data/enquiries";
import { listJobs } from "@/lib/data/jobs";
import { adminStats } from "@/lib/data/stats";
import { formatDate } from "@/lib/format";

export default async function AdminDashboard() {
  await requireUser("admin");
  const s = adminStats();
  const pending = listJobs({ status: "pending" });
  const apps = listApplications({ status: "submitted" }).slice(0, 5);
  const enquiries = listEnquiries({ status: "new" }).slice(0, 5);

  return (
    <>
      <PageHead title="Dashboard" sub="What needs your attention today.">
        <Link href="/admin/jobs/new" className="btn btn-primary btn-sm">Add a job</Link>
      </PageHead>

      <div className="stat-grid stat-grid-4">
        <StatCard label="Published jobs" value={s.publishedJobs} href="/admin/jobs?status=published" />
        <StatCard label="Employees" value={s.employees} href="/admin/employees" />
        <StatCard label="Employers" value={s.employers} href="/admin/employers" />
        <StatCard label="Applications" value={s.applications} href="/admin/applications" />
      </div>

      <section className="panel">
        <div className="panel-head">
          <h2>Vacancies awaiting review <span className="count">{pending.length}</span></h2>
          <Link href="/admin/jobs?status=pending" className="link-arrow">Open list</Link>
        </div>
        {pending.length ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Vacancy</th><th>Employer</th><th>Submitted</th><th>Decision</th></tr></thead>
              <tbody>
                {pending.map((j) => (
                  <tr key={j.id}>
                    <td><Link href={`/admin/jobs/${j.id}`}>{j.title}</Link><small>{j.industry} · {j.location || j.country}</small></td>
                    <td>{j.company ?? "Alpha Placement"}</td>
                    <td>{formatDate(j.created_at)}</td>
                    <td>
                      <StatusButtons action={changeJobStatus} id={j.id} options={[
                        { value: "published", label: "Publish" },
                        { value: "rejected", label: "Reject", danger: true },
                      ]} confirm={{ rejected: "Reject this vacancy?" }} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="empty">Nothing to review.</p>}
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>New applications <span className="count">{s.newApplications}</span></h2>
          <Link href="/admin/applications?status=submitted" className="link-arrow">All new</Link>
        </div>
        <ApplicationTable apps={apps} />
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>New enquiries <span className="count">{s.newEnquiries}</span></h2>
          <Link href="/admin/enquiries" className="link-arrow">All enquiries</Link>
        </div>
        {enquiries.length ? (
          <ul className="enquiry-mini">
            {enquiries.map((e) => (
              <li key={e.id}>
                <b>{e.name}</b>{e.company && ` · ${e.company}`} <span className="muted">({e.audience}, {formatDate(e.created_at)})</span>
                <p>{e.message || e.topic || "No message"}</p>
              </li>
            ))}
          </ul>
        ) : <p className="empty">No new enquiries.</p>}
      </section>
    </>
  );
}
