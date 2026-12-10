import Link from "next/link";
import { saveApplication } from "@/actions/admin";
import { APP_STATUSES, STATUS_LABEL } from "@/lib/constants";
import { formatDate } from "@/lib/format";
import type { Application } from "@/lib/data/applications";

/* Applications with an inline status and note editor. Used on the Applications page and on
   employee and job detail pages; `hide` drops the column that the page already shows. */
export default function ApplicationTable({ apps, hide }: { apps: Application[]; hide?: "employee" | "job" }) {
  if (!apps.length) return <p className="empty">No applications.</p>;
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {hide !== "employee" && <th>Candidate</th>}
            {hide !== "job" && <th>Job</th>}
            <th>Applied</th>
            <th>Status and internal note</th>
          </tr>
        </thead>
        <tbody>
          {apps.map((a) => (
            <tr key={a.id}>
              {hide !== "employee" && (
                <td><Link href={`/admin/employees/${a.employee_id}`}>{a.employee_name}</Link><small>{a.employee_email}</small></td>
              )}
              {hide !== "job" && (
                <td><Link href={`/admin/jobs/${a.job_id}`}>{a.job_title}</Link><small>{a.job_location || a.job_country}</small></td>
              )}
              <td>
                {formatDate(a.created_at)}
                {a.cover_note && <details className="cover-note"><summary>Candidate note</summary><p>{a.cover_note}</p></details>}
              </td>
              <td>
                <form action={saveApplication} className="inline-form">
                  <input type="hidden" name="id" value={a.id} />
                  <select name="status" defaultValue={a.status} aria-label="Status">
                    {APP_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                  </select>
                  <input name="admin_note" defaultValue={a.admin_note} placeholder="Internal note" aria-label="Internal note" />
                  <button type="submit" className="btn btn-ghost btn-sm">Save</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
