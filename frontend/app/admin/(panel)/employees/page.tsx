import Link from "next/link";
import RowLink from "@/components/shared/RowLink";
import { Badge, PageHead } from "@/components/shared/PortalShell";
import FilterBar from "@/components/shared/FilterBar";
import { requireUser } from "@/lib/auth";
import { USER_STATUSES } from "@/lib/constants";
import { listEmployees } from "@/lib/data/employees";
import { formatDate, param } from "@/lib/format";
import { INDUSTRY_NAMES } from "@/data/industries";

export default async function AdminEmployees({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireUser("admin");
  const sp = await searchParams;
  const f = { q: param(sp, "q"), industry: param(sp, "industry"), status: param(sp, "status") };
  const people = await listEmployees(f);

  return (
    <>
      <PageHead title="Employees" sub="Job seekers registered in the employee portal." />
      <FilterBar
        path="/admin/employees"
        q={f.q}
        placeholder="Name, email, phone or occupation"
        filters={[
          { name: "industry", label: "Industry", options: INDUSTRY_NAMES, value: f.industry },
          { name: "status", label: "Account", options: USER_STATUSES, value: f.status, statusLabels: true },
        ]}
      />
      <section className="panel">
        <p className="result-count">{people.length} {people.length === 1 ? "employee" : "employees"}</p>
        {people.length ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Name</th><th>Phone</th><th>Occupation</th><th>Experience</th><th>Destination</th><th>Applications</th><th>Joined</th><th>Account</th></tr></thead>
              <tbody>
                {people.map((p) => (
                  <RowLink key={p.id} href={`/admin/employees/${p.id}`}>
                    <td><Link href={`/admin/employees/${p.id}`}>{p.name}</Link><small>{p.email}</small></td>
                    <td>{p.phone}</td>
                    <td>{p.occupation}<small>{p.industry}</small></td>
                    <td>{p.experience_years} yrs</td>
                    <td>{p.preferred_country || "—"}</td>
                    <td>{p.applications}</td>
                    <td>{formatDate(p.created_at)}</td>
                    <td><Badge status={p.status} /></td>
                  </RowLink>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="empty">No employees match these filters.</p>}
      </section>
    </>
  );
}
