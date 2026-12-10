import Link from "next/link";
import { notFound } from "next/navigation";
import { changeUserStatus, removeUser, verifyEmployer } from "@/actions/admin";
import { Badge, PageHead } from "@/components/shared/PortalShell";
import { ConfirmButton } from "@/components/shared/PortalNav";
import StatusButtons from "@/components/admin/StatusButtons";
import { AdminEmployerForm } from "@/components/admin/forms";
import { requireUser } from "@/lib/auth";
import { getEmployer } from "@/lib/data/employers";
import { listJobs } from "@/lib/data/jobs";
import { listConversations } from "@/lib/data/messages";
import ThreadList from "@/components/shared/ThreadList";
import { formatDate } from "@/lib/format";

export default async function AdminEmployer({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("admin");
  const e = await getEmployer(Number((await params).id));
  if (!e) notFound();
  const [jobs, threads] = await Promise.all([listJobs({ employerId: e.id }), listConversations({ user: e.id })]);

  return (
    <>
      <p className="back-link"><Link href="/admin/employers">← All employers</Link></p>
      <PageHead
        title={e.company}
        sub={<>{e.industry} · hiring in {e.country} · {e.verified ? <Badge status="verified" label="Verified" /> : <Badge status="pending" label="Not verified" />} <Badge status={e.status} /></>}
      >
        <Link href={`/admin/messages/new?to=${e.id}`} className="btn btn-primary btn-sm">Send message</Link>
        <form action={verifyEmployer}>
          <input type="hidden" name="id" value={e.id} />
          <input type="hidden" name="verified" value={e.verified ? "0" : "1"} />
          <button type="submit" className={e.verified ? "btn btn-ghost btn-sm" : "btn btn-primary btn-sm"}>{e.verified ? "Remove verification" : "Mark as verified"}</button>
        </form>
        <StatusButtons action={changeUserStatus} id={e.id} current={e.status} options={[
          { value: "suspended", label: "Suspend account", danger: true },
          { value: "active", label: "Reactivate account" },
        ]} confirm={{ suspended: "Suspend this account? The employer will be logged out and cannot log in." }} />
        <form action={removeUser}>
          <input type="hidden" name="id" value={e.id} />
          <input type="hidden" name="role" value="employer" />
          <ConfirmButton message="Delete this employer account? Its vacancies are kept without an employer. This cannot be undone." className="btn btn-danger btn-sm">Delete</ConfirmButton>
        </form>
      </PageHead>

      <dl className="detail-list panel">
        <div><dt>Contact</dt><dd>{e.name}</dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${e.email}`}>{e.email}</a></dd></div>
        <div><dt>Phone</dt><dd><a href={`tel:${e.phone}`}>{e.phone}</a></dd></div>
        <div><dt>Website</dt><dd>{e.website ? <a href={e.website} target="_blank" rel="noopener noreferrer nofollow">{e.website}</a> : "—"}</dd></div>
        <div><dt>Company size</dt><dd>{e.company_size ? `${e.company_size} employees` : "—"}</dd></div>
        <div><dt>Joined</dt><dd>{formatDate(e.created_at)}</dd></div>
        <div><dt>Last log-in</dt><dd>{formatDate(e.last_login_at)}</dd></div>
      </dl>

      {e.about && (
        <section className="panel">
          <h2>About the company</h2>
          <p className="prewrap">{e.about}</p>
        </section>
      )}

      <section className="panel">
        <div className="panel-head">
          <h2>Messages <span className="count">{threads.length}</span></h2>
          <Link href={`/admin/messages/new?to=${e.id}`} className="link-arrow">New message</Link>
        </div>
        <ThreadList threads={threads} base="/admin/messages" admin hidePerson empty="No messages with this employer yet." />
      </section>

      <section className="panel">
        <h2>Vacancies <span className="count">{jobs.length}</span></h2>
        {jobs.length ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Vacancy</th><th>Positions</th><th>Applicants</th><th>Submitted</th><th>Status</th></tr></thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j.id}>
                    <td><Link href={`/admin/jobs/${j.id}`}>{j.title}</Link><small>{j.location || j.country}</small></td>
                    <td>{j.headcount}</td>
                    <td>{j.applicants}</td>
                    <td>{formatDate(j.created_at)}</td>
                    <td><Badge status={j.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="empty">No vacancies yet.</p>}
      </section>

      <section className="panel">
        <h2>Company details</h2>
        <AdminEmployerForm values={e} />
      </section>
    </>
  );
}
