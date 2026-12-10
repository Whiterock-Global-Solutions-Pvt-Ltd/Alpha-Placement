import Link from "next/link";
import { notFound } from "next/navigation";
import { changeUserStatus, removeUser } from "@/actions/admin";
import { Badge, PageHead } from "@/components/shared/PortalShell";
import { ConfirmButton } from "@/components/shared/PortalNav";
import StatusButtons from "@/components/admin/StatusButtons";
import { AdminEmployeeForm } from "@/components/admin/forms";
import ApplicationTable from "@/components/admin/ApplicationTable";
import { requireUser } from "@/lib/auth";
import { listApplications } from "@/lib/data/applications";
import { getEmployee } from "@/lib/data/employees";
import { listConversations } from "@/lib/data/messages";
import ThreadList from "@/components/shared/ThreadList";
import { formatDate } from "@/lib/format";

export default async function AdminEmployee({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("admin");
  const p = await getEmployee(Number((await params).id));
  if (!p) notFound();
  const [apps, threads] = await Promise.all([listApplications({ employeeId: p.id }), listConversations({ user: p.id })]);

  return (
    <>
      <p className="back-link"><Link href="/admin/employees">← All employees</Link></p>
      <PageHead title={p.name} sub={<>{p.occupation || "No occupation yet"}{p.industry && <> · {p.industry}</>} · <Badge status={p.status} /></>}>
        <Link href={`/admin/messages/new?to=${p.id}`} className="btn btn-primary btn-sm">Send message</Link>
        <StatusButtons action={changeUserStatus} id={p.id} current={p.status} options={[
          { value: "suspended", label: "Suspend account", danger: true },
          { value: "active", label: "Reactivate account" },
        ]} confirm={{ suspended: "Suspend this account? The employee will be logged out and cannot log in." }} />
        <form action={removeUser}>
          <input type="hidden" name="id" value={p.id} />
          <input type="hidden" name="role" value="employee" />
          <ConfirmButton message="Delete this employee and all their applications? This cannot be undone." className="btn btn-danger btn-sm">Delete</ConfirmButton>
        </form>
      </PageHead>

      <dl className="detail-list panel">
        <div><dt>Email</dt><dd><a href={`mailto:${p.email}`}>{p.email}</a></dd></div>
        <div><dt>Phone</dt><dd>{p.phone ? <a href={`tel:${p.phone}`}>{p.phone}</a> : "—"}</dd></div>
        <div><dt>Lives in</dt><dd>{p.current_country || "—"}</dd></div>
        <div><dt>Wants to work in</dt><dd>{p.preferred_country || "—"}</dd></div>
        <div><dt>Experience</dt><dd>{p.experience_years} years</dd></div>
        <div><dt>Qualification</dt><dd>{p.qualification || "—"}</dd></div>
        <div><dt>Languages</dt><dd>{p.languages || "—"}</dd></div>
        <div><dt>CV</dt><dd>{p.cv ? <a href={p.cv} target="_blank" rel="noopener noreferrer">Open CV</a> : "Not uploaded"}</dd></div>
        <div><dt>Passport</dt><dd>{p.passport ? <a href={p.passport} target="_blank" rel="noopener noreferrer">Open passport</a> : "Not uploaded"}</dd></div>
        <div><dt>Joined</dt><dd>{formatDate(p.created_at)}</dd></div>
        <div><dt>Last log-in</dt><dd>{formatDate(p.last_login_at)}</dd></div>
      </dl>

      {p.about && (
        <section className="panel">
          <h2>About</h2>
          <p className="prewrap">{p.about}</p>
        </section>
      )}

      <section className="panel">
        <div className="panel-head">
          <h2>Messages <span className="count">{threads.length}</span></h2>
          <Link href={`/admin/messages/new?to=${p.id}`} className="link-arrow">New message</Link>
        </div>
        <ThreadList threads={threads} base="/admin/messages" admin hidePerson empty="No messages with this employee yet." />
      </section>

      <section className="panel">
        <h2>Applications <span className="count">{p.applications}</span></h2>
        <ApplicationTable apps={apps} hide="employee" />
      </section>

      <section className="panel">
        <h2>Profile</h2>
        <AdminEmployeeForm values={p} />
      </section>
    </>
  );
}
