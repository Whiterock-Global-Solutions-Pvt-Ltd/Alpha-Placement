import Link from "next/link";
import { Badge } from "@/components/shared/PortalShell";
import JobTile from "@/components/employee/JobTile";
import { requireUser } from "@/lib/auth";
import { listMyApplications } from "@/lib/data/applications";
import { getMyEmployee } from "@/lib/data/employees";
import { listOpenJobs } from "@/lib/data/jobs";
import { listMyConversations } from "@/lib/data/messages";
import { formatDate } from "@/lib/format";

/* Profile fields that count towards "profile completeness", with the words shown when one is missing. */
const PROFILE_FIELDS = {
  phone: "Phone", occupation: "Occupation", industry: "Industry", qualification: "Qualification",
  languages: "Languages", current_country: "Current country", preferred_country: "Preferred country", about: "About you", cv: "CV",
} as const;

export default async function EmployeeDashboard({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  await requireUser("employee");
  const [me, apps, threads] = await Promise.all([getMyEmployee(), listMyApplications(), listMyConversations()]);
  const appliedTo = new Set(apps.map((a) => a.job_id));
  const industryLabel = me.industry || "all industries"; // empty for new Google sign-ups
  const industryJobs = await listOpenJobs({ industry: me.industry });
  const matches = industryJobs.filter((j) => !appliedTo.has(j.id)).slice(0, 6);
  const active = apps.filter((a) => a.status !== "rejected" && a.status !== "withdrawn");
  const missing = (Object.keys(PROFILE_FIELDS) as (keyof typeof PROFILE_FIELDS)[]).filter((f) => !String(me[f] ?? "").trim());
  const total = Object.keys(PROFILE_FIELDS).length;
  const complete = Math.round(((total - missing.length) / total) * 100);
  const unread = threads.reduce((n, t) => n + t.unread, 0);
  const { welcome } = await searchParams;

  return (
    <>
      <section className="welcome-banner">
        <div className="welcome-text">
          <h1>Welcome, {me.name.split(" ")[0]}!</h1>
          <p>{welcome ? "Your account is ready. Complete your profile and start applying." : "Here is where your job search stands today."}</p>
        </div>
        <div className="banner-stats">
          <Link href="/employee/applications"><strong>{active.length}</strong><span>Active applications</span></Link>
          <Link href={`/employee/jobs?industry=${encodeURIComponent(me.industry)}`}><strong>{industryJobs.length}</strong><span>Open jobs in {industryLabel}</span></Link>
          <Link href="/employee/messages"><strong>{unread}</strong><span>Unread messages</span></Link>
        </div>
        <Link href="/employee/jobs" className="btn btn-white btn-sm">Browse jobs</Link>
      </section>

      <div className="dash-cols">
        <section className="panel">
          <h2>Profile completeness</h2>
          <div className="profile-meter">
            <div className="meter-ring" style={{ "--p": complete } as React.CSSProperties} role="img" aria-label={`Profile ${complete}% complete`}>
              <span>{complete}%</span>
            </div>
            <div>
              {missing.length ? (
                <>
                  <p className="muted">Still missing:</p>
                  <ul className="meter-missing">{missing.map((f) => <li key={f}>{PROFILE_FIELDS[f]}</li>)}</ul>
                  <Link href="/employee/profile" className="btn btn-primary btn-sm">Complete your profile</Link>
                </>
              ) : (
                <p className="muted">Your profile is complete. Keep it up to date when your experience changes.</p>
              )}
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-head">
            <h2>Messages {unread > 0 && <span className="count">{unread} new</span>}</h2>
            <Link href="/employee/messages" className="link-arrow">All</Link>
          </div>
          {threads.length ? (
            <ul className="mini-list">
              {threads.slice(0, 3).map((t) => (
                <li key={t.id} className={t.unread ? "is-unread" : undefined}>
                  <Link href={`/employee/messages/${t.id}`}>{t.subject}</Link>
                  <small>{formatDate(t.last_message_at)}{t.unread > 0 && ` · ${t.unread} new`}</small>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty">No messages yet. Our team will write to you here.</p>
          )}
          <Link href="/employee/messages/new" className="btn btn-ghost btn-sm">Ask us a question</Link>
        </section>

        <section className="panel">
          <div className="panel-head">
            <h2>My applications</h2>
            <Link href="/employee/applications" className="link-arrow">All</Link>
          </div>
          {apps.length ? (
            <ul className="mini-list">
              {apps.slice(0, 4).map((a) => (
                <li key={a.id}>
                  <Link href={`/employee/jobs/${a.job_id}`}>{a.job_title}</Link>
                  <small>{a.job_location || a.job_country} · {formatDate(a.created_at)}</small>
                  <Badge status={a.status} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty">You have not applied for any jobs yet.</p>
          )}
        </section>
      </div>

      <section className="panel">
        <div className="panel-head">
          <h2>Jobs for you</h2>
          <Link href="/employee/jobs" className="link-arrow">All jobs</Link>
        </div>
        {matches.length ? (
          <div className="job-tiles">{matches.map((j) => <JobTile key={j.id} job={j} />)}</div>
        ) : (
          <div className="empty-cta">
            <p>No new jobs in {industryLabel} right now. Look at other industries, or ask us to tell you when a job comes in.</p>
            <Link href="/employee/jobs" className="btn btn-primary btn-sm">Browse all jobs</Link>
          </div>
        )}
      </section>
    </>
  );
}
