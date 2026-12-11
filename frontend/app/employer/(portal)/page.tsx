import Link from "next/link";
import { redirect } from "next/navigation";
import { PageHead, StatCard } from "@/components/shared/PortalShell";
import VacancyTable from "@/components/employer/VacancyTable";
import { requireUser } from "@/lib/auth";
import { getMyEmployer } from "@/lib/data/employers";
import { listMyVacancies } from "@/lib/data/jobs";

export default async function EmployerDashboard({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  await requireUser("employer");
  const [me, jobs] = await Promise.all([getMyEmployer(), listMyVacancies()]);
  const { welcome } = await searchParams;
  if (!me.company) redirect("/employer/profile"); // e.g. a new Google sign-up: company details come first

  return (
    <>
      <PageHead title={me.company} sub={welcome ? "Your employer account is ready. Post your first vacancy to get started." : `Welcome back, ${me.name.split(" ")[0]}.`}>
        <Link href="/employer/vacancies/new" className="btn btn-primary btn-sm">Post a vacancy</Link>
      </PageHead>

      {!me.verified && (
        <p className="notice notice-info">Our team will contact you to verify your company. You can post vacancies now; they are published after review.</p>
      )}

      <div className="stat-grid">
        <StatCard label="Published vacancies" value={jobs.filter((j) => j.status === "published").length} href="/employer/vacancies" />
        <StatCard label="Awaiting review" value={jobs.filter((j) => j.status === "pending").length} href="/employer/vacancies" />
        <StatCard label="Applicants" value={jobs.reduce((n, j) => n + j.applicants, 0)} />
      </div>

      <section className="panel">
        <div className="panel-head">
          <h2>Recent vacancies</h2>
          <Link href="/employer/vacancies" className="link-arrow">All vacancies</Link>
        </div>
        {jobs.length ? <VacancyTable jobs={jobs.slice(0, 5)} /> : (
          <p className="empty">No vacancies yet. <Link href="/employer/vacancies/new">Post your first vacancy</Link>.</p>
        )}
      </section>

      <section className="panel">
        <h2>How it works</h2>
        <ol className="mini-steps">
          <li><b>Post a vacancy.</b> Tell us the role, salary, location and requirements.</li>
          <li><b>We review it.</b> We check the permit route and agree terms with you before publishing.</li>
          <li><b>We screen candidates.</b> Qualifications, experience and language are checked first.</li>
          <li><b>You interview.</b> We send you a shortlist and support the permit process.</li>
        </ol>
      </section>
    </>
  );
}
