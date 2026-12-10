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
import { formatDate } from "@/lib/format";

export default async function AdminEmployee({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("admin");
  const p = getEmployee(Number((await params).id));
  if (!p) notFound();

  return (
    <>
      <p className="back-link"><Link href="/admin/employees">← All employees</Link></p>
      <PageHead title={p.name} sub={<>{p.occupation} · {p.industry} · <Badge status={p.status} /></>}>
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
        <div><dt>Phone</dt><dd><a href={`tel:${p.phone}`}>{p.phone}</a></dd></div>
        <div><dt>Joined</dt><dd>{formatDate(p.created_at)}</dd></div>
        <div><dt>Last log-in</dt><dd>{formatDate(p.last_login_at)}</dd></div>
      </dl>

      <section className="panel">
        <h2>Applications <span className="count">{p.applications}</span></h2>
        <ApplicationTable apps={listApplications({ employeeId: p.id })} hide="employee" />
      </section>

      <section className="panel">
        <h2>Profile</h2>
        <AdminEmployeeForm values={p} />
      </section>
    </>
  );
}
