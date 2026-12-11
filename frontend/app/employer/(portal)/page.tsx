import Link from "next/link";
import { redirect } from "next/navigation";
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
      <section className="welcome-banner">
        <div className="welcome-text">
          <h1>Welcome, {me.name.split(" ")[0]}!</h1>
          <p>{welcome ? "Your employer account is ready. Post your first vacancy to get started." : `${me.company}: here is how your vacancies are doing.`}</p>
        </div>
        <div className="banner-stats">
          <Link href="/employer/vacancies"><strong>{jobs.filter((j) => j.status === "published").length}</strong><span>Published vacancies</span></Link>
          <Link href="/employer/vacancies"><strong>{jobs.filter((j) => j.status === "pending").length}</strong><span>Awaiting review</span></Link>
          <Link href="/employer/vacancies"><strong>{jobs.reduce((n, j) => n + j.applicants, 0)}</strong><span>Applicants</span></Link>
        </div>
        <Link href="/employer/vacancies/new" className="btn btn-white btn-sm">Post a vacancy</Link>
      </section>

      {!me.verified && (
        <p className="notice notice-info">Our team will contact you to verify your company. You can post vacancies now; they are published after review.</p>
      )}

      <div className="dash-split">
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
      </div>
    </>
  );
}
