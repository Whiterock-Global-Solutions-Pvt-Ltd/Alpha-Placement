import { PageHead } from "@/components/shared/PortalShell";
import FilterBar from "@/components/shared/FilterBar";
import ApplicationTable from "@/components/admin/ApplicationTable";
import { requireUser } from "@/lib/auth";
import { APP_STATUSES } from "@/lib/constants";
import { listApplications } from "@/lib/data/applications";
import { param } from "@/lib/format";

export default async function AdminApplications({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireUser("admin");
  const sp = await searchParams;
  const f = { q: param(sp, "q"), status: param(sp, "status") };
  const apps = await listApplications(f);

  return (
    <>
      <PageHead title="Applications" sub="Move each application through the stages. Employees see the status in their portal; internal notes stay private." />
      <FilterBar
        path="/admin/applications"
        q={f.q}
        placeholder="Candidate name, email or job"
        filters={[{ name: "status", label: "Status", options: APP_STATUSES, value: f.status, statusLabels: true }]}
      />
      <section className="panel">
        <p className="result-count">{apps.length} {apps.length === 1 ? "application" : "applications"}</p>
        <ApplicationTable apps={apps} />
      </section>
    </>
  );
}
