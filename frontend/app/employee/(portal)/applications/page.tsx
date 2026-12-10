import Link from "next/link";
import { withdrawApplication } from "@/actions/employee";
import { Badge, PageHead } from "@/components/shared/PortalShell";
import { ConfirmButton } from "@/components/shared/PortalNav";
import { requireUser } from "@/lib/auth";
import { listApplications } from "@/lib/data/applications";
import { formatDate } from "@/lib/format";

export default async function EmployeeApplications() {
  const user = await requireUser("employee");
  const apps = listApplications({ employeeId: user.id });

  return (
    <>
      <PageHead title="My applications" sub="We update the status as your application moves forward." />
      <section className="panel">
        {apps.length ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Job</th><th>Applied</th><th>Last update</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
              <tbody>
                {apps.map((a) => (
                  <tr key={a.id}>
                    <td><Link href={`/employee/jobs/${a.job_id}`}>{a.job_title}</Link><small>{a.job_location || a.job_country}</small></td>
                    <td>{formatDate(a.created_at)}</td>
                    <td>{formatDate(a.updated_at)}</td>
                    <td><Badge status={a.status} /></td>
                    <td className="cell-actions">
                      {(a.status === "submitted" || a.status === "reviewing") && (
                        <form action={withdrawApplication}>
                          <input type="hidden" name="id" value={a.id} />
                          <ConfirmButton message="Withdraw this application?" className="link-btn danger">Withdraw</ConfirmButton>
                        </form>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty">No applications yet. <Link href="/employee/jobs">Find a job</Link> to apply.</p>
        )}
      </section>
    </>
  );
}
