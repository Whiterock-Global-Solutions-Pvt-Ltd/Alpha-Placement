import { PageHead } from "@/components/shared/PortalShell";
import JobTile from "@/components/employee/JobTile";
import FilterBar from "@/components/shared/FilterBar";
import { requireUser } from "@/lib/auth";
import { listMyApplications } from "@/lib/data/applications";
import { listOpenJobs } from "@/lib/data/jobs";
import { param } from "@/lib/format";
import { INDUSTRY_NAMES } from "@/data/industries";
import { JOB_COUNTRIES } from "@/data/job-countries";

export default async function EmployeeJobs({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireUser("employee");
  const sp = await searchParams;
  const f = { q: param(sp, "q"), industry: param(sp, "industry"), country: param(sp, "country") };
  const [jobs, mine] = await Promise.all([listOpenJobs(f), listMyApplications()]);
  const applied = new Map(mine.map((a) => [a.job_id, a.status]));

  return (
    <>
      <PageHead title="Find jobs" sub="Verified overseas vacancies. Open a job to see the details and apply." />
      <FilterBar
        path="/employee/jobs"
        q={f.q}
        placeholder="Job title, location or company"
        filters={[
          { name: "industry", label: "Industry", options: INDUSTRY_NAMES, value: f.industry },
          { name: "country", label: "Country", options: JOB_COUNTRIES, value: f.country },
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
