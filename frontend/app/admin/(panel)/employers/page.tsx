import Link from "next/link";
import RowLink from "@/components/shared/RowLink";
import { Badge, PageHead } from "@/components/shared/PortalShell";
import FilterBar from "@/components/shared/FilterBar";
import { requireUser } from "@/lib/auth";
import { listEmployers } from "@/lib/data/employers";
import { formatDate, param } from "@/lib/format";
import { INDUSTRY_NAMES } from "@/data/industries";

export default async function AdminEmployers({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireUser("admin");
  const sp = await searchParams;
  const f = { q: param(sp, "q"), industry: param(sp, "industry"), status: param(sp, "status") };
  const list = await listEmployers(f);

  return (
    <>
      <PageHead title="Employers" sub="Companies registered in the employer portal. Verify each company before publishing its vacancies." />
      <FilterBar
        path="/admin/employers"
        q={f.q}
        placeholder="Company, contact or email"
        filters={[
          { name: "industry", label: "Industry", options: INDUSTRY_NAMES, value: f.industry },
          { name: "status", label: "Status", options: ["unverified", "active", "suspended"], value: f.status, statusLabels: true },
        ]}
      />
      <section className="panel">
        <p className="result-count">{list.length} {list.length === 1 ? "employer" : "employers"}</p>
        {list.length ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Company</th><th>Contact</th><th>Hiring in</th><th>Industry</th><th>Vacancies</th><th>Joined</th><th>Status</th></tr></thead>
              <tbody>
                {list.map((e) => (
                  <RowLink key={e.id} href={`/admin/employers/${e.id}`}>
                    <td><Link href={`/admin/employers/${e.id}`}>{e.company}</Link><small>{e.company_size} employees</small></td>
                    <td>{e.name}<small>{e.email}</small></td>
                    <td>{e.country}</td>
                    <td>{e.industry}</td>
                    <td>{e.vacancies}</td>
                    <td>{formatDate(e.created_at)}</td>
                    <td>
                      {e.verified ? <Badge status="verified" label="Verified" /> : <Badge status="pending" label="Not verified" />}
                      {e.status === "suspended" && <> <Badge status="suspended" /></>}
                    </td>
                  </RowLink>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="empty">No employers match these filters.</p>}
      </section>
    </>
  );
}
