import Link from "next/link";
import { PageHead } from "@/components/shared/PortalShell";
import VacancyTable from "@/components/employer/VacancyTable";
import { requireUser } from "@/lib/auth";
import { listJobs } from "@/lib/data/jobs";

export default async function EmployerVacancies({ searchParams }: { searchParams: Promise<{ submitted?: string }> }) {
  const user = await requireUser("employer");
  const jobs = listJobs({ employerId: user.id });
  const { submitted } = await searchParams;

  return (
    <>
      <PageHead title="My vacancies" sub="Applicant numbers update as candidates apply. Our team shares shortlisted candidates with you.">
        <Link href="/employer/vacancies/new" className="btn btn-primary btn-sm">Post a vacancy</Link>
      </PageHead>
      {submitted && <p className="notice notice-ok">Thank you. Your vacancy was sent for review. We will contact you before it is published.</p>}
      <section className="panel">
        {jobs.length ? <VacancyTable jobs={jobs} /> : <p className="empty">No vacancies yet.</p>}
      </section>
    </>
  );
}
