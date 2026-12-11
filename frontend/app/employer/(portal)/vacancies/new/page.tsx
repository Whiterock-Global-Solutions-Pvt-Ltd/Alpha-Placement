import { redirect } from "next/navigation";
import { PageHead } from "@/components/shared/PortalShell";
import { VacancyForm } from "@/components/employer/forms";
import { requireUser } from "@/lib/auth";
import { getMyEmployer } from "@/lib/data/employers";

export default async function NewVacancy() {
  await requireUser("employer");
  if (!(await getMyEmployer()).company) redirect("/employer/profile"); // company details come first
  return (
    <>
      <PageHead compact title="Post a vacancy" sub="Our team reviews every vacancy and checks the permit route before candidates can see it." />
      <section className="panel"><VacancyForm /></section>
    </>
  );
}
