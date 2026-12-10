import Link from "next/link";
import { changeJobStatus } from "@/actions/admin";
import { Badge, PageHead, StatCard } from "@/components/shared/PortalShell";
import StatusButtons from "@/components/admin/StatusButtons";
import ApplicationTable from "@/components/admin/ApplicationTable";
import ThreadList from "@/components/shared/ThreadList";
import { requireUser } from "@/lib/auth";
import { listApplications } from "@/lib/data/applications";
import { listEmployees } from "@/lib/data/employees";
import { listEmployers } from "@/lib/data/employers";
import { listEnquiries } from "@/lib/data/enquiries";
import { listJobs } from "@/lib/data/jobs";
import { listConversations } from "@/lib/data/messages";
import { adminStats } from "@/lib/data/stats";
import { formatDate } from "@/lib/format";

export default async function AdminDashboard() {
  await requireUser("admin");
  const [s, pending, newApps, newEnquiries, unread, employees, employers] = await Promise.all([
    adminStats(),
    listJobs({ status: "pending" }),
    listApplications({ status: "submitted" }),
    listEnquiries({ status: "new" }),
    listConversations({ unread: true }),
    listEmployees(),
    listEmployers(),
  ]);
  const apps = newApps.slice(0, 5);
  const enquiries = newEnquiries.slice(0, 5);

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
          <h2>Newest employees <span className="count">{s.employees}</span></h2>
          <Link href="/admin/employees" className="link-arrow">All employees</Link>
        </div>
        {employees.length ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Name</th><th>Phone</th><th>Occupation</th><th>Experience</th><th>From → To</th><th>Applications</th><th>Joined</th><th>Account</th></tr></thead>
              <tbody>
                {employees.slice(0, 8).map((p) => (
                  <tr key={p.id}>
                    <td><Link href={`/admin/employees/${p.id}`}>{p.name}</Link><small>{p.email}</small></td>
                    <td>{p.phone || "—"}</td>
                    <td>{p.occupation || "—"}<small>{p.industry}</small></td>
                    <td>{p.experience_years} yrs</td>
                    <td>{p.current_country || "—"} → {p.preferred_country || "—"}</td>
                    <td>{p.applications}</td>
                    <td>{formatDate(p.created_at)}</td>
                    <td><Badge status={p.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="empty">No employees yet.</p>}
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Newest employers <span className="count">{s.employers}</span></h2>
          <Link href="/admin/employers" className="link-arrow">All employers</Link>
        </div>
        {employers.length ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Company</th><th>Contact</th><th>Phone</th><th>Country</th><th>Industry</th><th>Vacancies</th><th>Joined</th><th>Status</th></tr></thead>
              <tbody>
                {employers.slice(0, 8).map((e) => (
                  <tr key={e.id}>
                    <td><Link href={`/admin/employers/${e.id}`}>{e.company}</Link><small>{e.company_size}</small></td>
                    <td>{e.name}<small>{e.email}</small></td>
                    <td>{e.phone || "—"}</td>
                    <td>{e.country || "—"}</td>
                    <td>{e.industry || "—"}</td>
                    <td>{e.vacancies}</td>
                    <td>{formatDate(e.created_at)}</td>
                    <td>
                      {e.verified ? <Badge status="verified" label="Verified" /> : <Badge status="pending" label="Not verified" />}
                      {e.status === "suspended" && <> <Badge status="suspended" /></>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="empty">No employers yet.</p>}
      </section>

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
          <h2>Unread messages <span className="count">{s.unreadMessages}</span></h2>
          <Link href="/admin/messages" className="link-arrow">All messages</Link>
        </div>
        <ThreadList threads={unread.slice(0, 5)} base="/admin/messages" admin empty="No unread messages." />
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
