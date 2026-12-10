import { closeVacancy } from "@/actions/employer";
import { Badge } from "../shared/PortalShell";
import { ConfirmButton } from "../shared/PortalNav";
import { formatDate } from "@/lib/format";
import type { Job } from "@/lib/data/jobs";

/* An employer's own vacancies with status and number of applicants. */
export default function VacancyTable({ jobs }: { jobs: Job[] }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead><tr><th>Vacancy</th><th>Posted</th><th>Positions</th><th>Applicants</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {jobs.map((j) => (
            <tr key={j.id}>
              <td><b>{j.title}</b><small>{j.industry} · {j.location || j.country}</small></td>
              <td>{formatDate(j.created_at)}</td>
              <td>{j.headcount}</td>
              <td>{j.applicants}</td>
              <td><Badge status={j.status} /></td>
              <td className="cell-actions">
                {(j.status === "published" || j.status === "pending") && (
                  <form action={closeVacancy}>
                    <input type="hidden" name="id" value={j.id} />
                    <ConfirmButton message="Close this vacancy? Candidates will no longer be able to apply." className="link-btn danger">Close</ConfirmButton>
                  </form>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
