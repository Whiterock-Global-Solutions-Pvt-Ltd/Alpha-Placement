import Link from "next/link";
import { PageHead } from "@/components/shared/PortalShell";
import { AdminSendForm, type Person } from "@/components/shared/message-forms";
import { requireUser } from "@/lib/auth";
import { listEmployees } from "@/lib/data/employees";
import { listEmployers } from "@/lib/data/employers";
import { getJob, listJobs } from "@/lib/data/jobs";
import { param, params } from "@/lib/format";
import { salaryText } from "@/data/currencies";

/* New message. ?to=12 (or ?to=12,15) picks the recipients; ?job=3 writes about that job. */
export default async function NewAdminMessage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireUser("admin");
  const sp = await searchParams;
  const to = params(sp, "to").map(Number).filter(Boolean);
  const jobId = Number(param(sp, "job")) || 0;

  const [employees, employers, published, job] = await Promise.all([
    listEmployees({ status: "active" }),
    listEmployers({ status: "active" }),
    listJobs({ status: "published" }),
    jobId ? getJob(jobId) : Promise.resolve(undefined),
  ]);

  const people: Person[] = [
    ...employees.map((e) => ({
      id: e.id, group: "Employees" as const,
      label: `${e.name} · ${e.occupation || "no occupation"}${e.industry ? ` · ${e.industry}` : ""}${e.preferred_country ? ` → ${e.preferred_country}` : ""}`,
      search: [e.name, e.email, e.occupation, e.industry, e.preferred_country, e.current_country].join(" "),
    })),
    ...employers.map((e) => ({
      id: e.id, group: "Employers" as const,
      label: `${e.company} · ${e.name}${e.country ? ` · ${e.country}` : ""}`,
      search: [e.company, e.name, e.email, e.industry, e.country].join(" "),
    })),
  ];
  const jobs = published.map((j) => ({ id: j.id, title: `${j.title} · ${j.location || j.country}` }));
  if (job && !jobs.some((j) => j.id === job.id)) jobs.unshift({ id: job.id, title: `${job.title} · ${job.location || job.country}` });

  const body = job
    ? [
        "Hello,",
        "",
        "We have a vacancy that may suit you:",
        "",
        `${job.title} – ${job.location || job.country}`,
        job.salary ? `Salary: ${salaryText(job)}` : null,
        job.contract ? `Contract: ${job.contract}` : null,
        job.route ? `Visa route: ${job.route}` : null,
        "",
        "Log in to your portal to see the details and apply, or reply to this message with any questions.",
        "",
        "Alpha Placement",
      ].filter((line) => line !== null).join("\n")
    : undefined;

  return (
    <>
      <p className="back-link"><Link href="/admin/messages">← All messages</Link></p>
      <PageHead
        title={job ? `Send “${job.title}”` : "New message"}
        sub={job ? `The list is filtered to ${job.industry}. Choose the people this job suits.` : "Write to one or many employees and employers."}
      />
      <section className="panel">
        <AdminSendForm
          people={people}
          selected={to}
          jobs={jobs}
          jobId={job?.id}
          subject={job ? `New job: ${job.title}` : undefined}
          body={body}
          filter={job && !to.length ? job.industry : ""}
        />
      </section>
    </>
  );
}
