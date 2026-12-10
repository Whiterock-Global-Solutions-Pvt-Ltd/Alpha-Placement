import { PageHead } from "@/components/shared/PortalShell";
import JobTile from "@/components/employee/JobTile";
import FilterBar from "@/components/shared/FilterBar";
import { requireUser } from "@/lib/auth";
import { listApplications } from "@/lib/data/applications";
import { listJobs } from "@/lib/data/jobs";
import { param } from "@/lib/format";
import { DESTINATION_NAMES, INDUSTRY_NAMES } from "@/data/industries";

export default async function EmployeeJobs({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireUser("employee");
  const sp = await searchParams;
  const f = { q: param(sp, "q"), industry: param(sp, "industry"), country: param(sp, "country") };
  const jobs = listJobs({ status: "published", ...f });
  const applied = new Map(listApplications({ employeeId: user.id }).map((a) => [a.job_id, a.status]));

  return (
    <>
      <PageHead title="Find jobs" sub="Verified overseas vacancies. Open a job to see the details and apply." />
      <FilterBar
        path="/employee/jobs"
        q={f.q}
        placeholder="Job title, location or company"
        filters={[
          { name: "industry", label: "Industry", options: INDUSTRY_NAMES, value: f.industry },
          { name: "country", label: "Country", options: DESTINATION_NAMES, value: f.country },
        ]}
      />
      <p className="result-count">{jobs.length} {jobs.length === 1 ? "job" : "jobs"}</p>
      {jobs.length ? (
        <div className="job-tiles">{jobs.map((j) => <JobTile key={j.id} job={j} applied={applied.get(j.id)} />)}</div>
      ) : (
        <p className="empty panel">No jobs match your search. Try another industry or country.</p>
      )}
    </>
  );
}
