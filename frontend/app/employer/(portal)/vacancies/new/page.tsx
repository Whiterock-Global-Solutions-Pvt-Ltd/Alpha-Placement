import { PageHead } from "@/components/shared/PortalShell";
import { VacancyForm } from "@/components/employer/forms";
import { requireUser } from "@/lib/auth";

export default async function NewVacancy() {
  await requireUser("employer");
  return (
    <>
      <PageHead title="Post a vacancy" sub="Our team reviews every vacancy and checks the permit route before candidates can see it." />
      <section className="panel"><VacancyForm /></section>
    </>
  );
}
