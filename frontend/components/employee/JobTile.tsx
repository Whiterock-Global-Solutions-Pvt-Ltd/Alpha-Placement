import Link from "next/link";
import Icon from "../shared/Icon";
import { Badge } from "../shared/PortalShell";
import type { Job } from "@/lib/data/jobs";

/* Compact job card for the employee portal. */
export default function JobTile({ job, applied }: { job: Job; applied?: string }) {
  const href = `/employee/jobs/${job.id}`;
  return (
    <article className="job-tile">
      <div className="job-tile-top">
        <span className="job-tile-industry">{job.industry}</span>
        {applied && <Badge status={applied} />}
      </div>
      <h3><Link href={href}>{job.title}</Link></h3>
      <JobMeta job={job} />
      <Link href={href} className="link-arrow">{applied ? "View job" : "View and apply"}</Link>
    </article>
  );
}

export function JobMeta({ job, full }: { job: Job; full?: boolean }) {
  return (
    <ul className="job-tile-meta">
      <li><Icon name="pin" />{job.location || job.country}</li>
      {job.route && <li><Icon name="visa" />{job.route}</li>}
      {job.salary && <li><Icon name="money" />{job.salary}</li>}
      <li><Icon name="clock" />{job.contract}</li>
      {full && <li><Icon name="users" />{job.headcount} {job.headcount === 1 ? "position" : "positions"}</li>}
    </ul>
  );
}
