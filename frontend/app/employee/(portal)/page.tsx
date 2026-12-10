import Link from "next/link";
import { Badge, PageHead, StatCard } from "@/components/shared/PortalShell";
import JobTile from "@/components/employee/JobTile";
import { requireUser } from "@/lib/auth";
import { listApplications } from "@/lib/data/applications";
import { getEmployee } from "@/lib/data/employees";
import { listJobs } from "@/lib/data/jobs";
import { formatDate } from "@/lib/format";

const PROFILE_FIELDS = ["phone", "occupation", "industry", "qualification", "languages", "current_country", "preferred_country", "about"] as const;

export default async function EmployeeDashboard({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const user = await requireUser("employee");
  const me = getEmployee(user.id)!;
  const apps = listApplications({ employeeId: user.id });
  const appliedTo = new Set(apps.map((a) => a.job_id));
  const industryLabel = me.industry || "all industries"; // empty for new Google sign-ups
  const industryJobs = listJobs({ status: "published", industry: me.industry });
  const matches = industryJobs.filter((j) => !appliedTo.has(j.id)).slice(0, 4);
  const active = apps.filter((a) => a.status !== "rejected" && a.status !== "withdrawn");
  const complete = Math.round((PROFILE_FIELDS.filter((f) => String(me[f] ?? "").trim()).length / PROFILE_FIELDS.length) * 100);
  const { welcome } = await searchParams;

  return (
    <>
      <PageHead
        title={`Hello, ${me.name.split(" ")[0]}`}
        sub={welcome ? "Your account is ready. Complete your profile and start applying." : "Here is where your applications stand."}
      />

      <div className="stat-grid">
        <StatCard label="Active applications" value={active.length} href="/employee/applications" />
        <StatCard label={`Open jobs in ${industryLabel}`} value={industryJobs.length} href={`/employee/jobs?industry=${encodeURIComponent(me.industry)}`} />
        <StatCard label="Profile complete" value={`${complete}%`} href="/employee/profile" />
      </div>

      {complete < 100 && (
        <p className="notice notice-info">A complete profile helps us match you faster. <Link href="/employee/profile">Finish your profile →</Link></p>
      )}

      <section className="panel">
        <div className="panel-head">
          <h2>Jobs for you</h2>
          <Link href="/employee/jobs" className="link-arrow">All jobs</Link>
        </div>
        {matches.length ? (
          <div className="job-tiles">{matches.map((j) => <JobTile key={j.id} job={j} />)}</div>
        ) : (
          <p className="empty">No new jobs in {industryLabel} right now. <Link href="/employee/jobs">Browse other industries</Link>.</p>
        )}
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Recent applications</h2>
          <Link href="/employee/applications" className="link-arrow">All applications</Link>
        </div>
        {apps.length ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Job</th><th>Applied</th><th>Status</th></tr></thead>
              <tbody>
                {apps.slice(0, 5).map((a) => (
                  <tr key={a.id}>
                    <td><Link href={`/employee/jobs/${a.job_id}`}>{a.job_title}</Link><small>{a.job_location || a.job_country}</small></td>
                    <td>{formatDate(a.created_at)}</td>
                    <td><Badge status={a.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty">You have not applied for any jobs yet.</p>
        )}
      </section>
    </>
  );
}
