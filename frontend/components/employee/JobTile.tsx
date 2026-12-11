import Link from "next/link";
import Icon, { type IconName } from "../shared/Icon";
import { Badge } from "../shared/PortalShell";
import type { Job } from "@/lib/data/jobs";
import { INDUSTRIES } from "@/data/industries";
import { salaryText } from "@/data/currencies";

/* Compact job card for the employee portal. Every card has a cover of the same size, so a row of cards
   stays even: the job photo or flyer if it has one (its top part), otherwise a branded cover with the
   industry icon. The whole card is clickable and opens the job page, which shows the image in full. */
export default function JobTile({ job, applied }: { job: Job; applied?: string }) {
  const href = `/employee/jobs/${job.id}`;
  return (
    <article className="job-tile has-image">
      {job.image ? (
        <div className="job-tile-img">
          {/* Plain <img>: the file comes from the API storage (local disk now, S3 later). */}
          <img src={job.image} alt="" loading="lazy" />
        </div>
      ) : (
        <JobCover job={job} />
      )}
      <div className="job-tile-body">
        <div className="job-tile-top">
          <span className="job-tile-industry">{job.industry}</span>
          {applied && <Badge status={applied} />}
        </div>
        <h3><Link href={href} className="job-tile-link">{job.title}</Link></h3>
        <JobMeta job={job} />
        <span className="link-arrow" aria-hidden="true">{applied ? "View job" : "View and apply"}</span>
      </div>
    </article>
  );
}

/* Cover picture: the first role keyword found in the job title wins, so two jobs in one industry
   (an electrician and a mechanical engineer) look different; otherwise the industry picture. */
const ROLE_ICON: [RegExp, IconName][] = [
  [/electric/i, "bolt"],
  [/weld/i, "flame"],
  [/mechanic|plumb|hvac|maintenance|technician|fitter/i, "wrench"],
  [/nurse|doctor|care|pharmac|physio|medical/i, "medical"],
  [/chef|cook|kitchen/i, "chef"],
  [/driver|truck|hgv|bus\b|logistic/i, "truck"],
  [/develop|software|data|cyber|cloud|\bit\b/i, "laptop"],
  [/civil|construct|site|survey/i, "hardhat"],
  [/automat|mechatron|process|metal/i, "gear"],
];
const INDUSTRY_ICON: Record<string, IconName> = {
  healthcare: "medical", engineering: "wrench", construction: "hardhat", industrial: "gear",
  it: "laptop", logistics: "truck", hospitality: "chef",
};

/** Stand-in cover for a job without a photo: the industry colour, a picture for the role, and the country (the card lists the full location). */
function JobCover({ job }: { job: Job }) {
  const industry = INDUSTRIES.find((i) => i.name === job.industry);
  return (
    <div className={`job-tile-img job-cover job-cover-${industry?.slug ?? "other"}`} aria-hidden="true">
      <Icon name={ROLE_ICON.find(([re]) => re.test(job.title))?.[1] ?? INDUSTRY_ICON[industry?.slug ?? ""] ?? "brief"} className="job-cover-icon" />
      <span className="job-cover-place"><Icon name="pin" /><span>{job.country}</span></span>
    </div>
  );
}

/** "No experience needed", "1+ year of experience", "3+ years of experience". */
export function experienceText(years: number) {
  return years === 0 ? "No experience needed" : `${years}+ ${years === 1 ? "year" : "years"} of experience`;
}

export function JobMeta({ job, full }: { job: Job; full?: boolean }) {
  return (
    <ul className="job-tile-meta">
      <li><Icon name="pin" />{job.location || job.country}</li>
      {job.min_experience != null && <li><Icon name="brief" />{experienceText(job.min_experience)}</li>}
      {job.route && <li><Icon name="visa" />{job.route}</li>}
      {job.salary && <li><Icon name="money" />{salaryText(job)}</li>}
      <li><Icon name="clock" />{job.contract}</li>
      {full && <li><Icon name="users" />{job.headcount} {job.headcount === 1 ? "position" : "positions"}</li>}
    </ul>
  );
}
