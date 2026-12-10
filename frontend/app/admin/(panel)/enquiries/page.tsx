import { changeEnquiryStatus, removeEnquiry } from "@/actions/admin";
import { Badge, PageHead } from "@/components/shared/PortalShell";
import { ConfirmButton } from "@/components/shared/PortalNav";
import FilterBar from "@/components/shared/FilterBar";
import StatusButtons from "@/components/admin/StatusButtons";
import { requireUser } from "@/lib/auth";
import { ENQUIRY_STATUSES, STATUS_LABEL } from "@/lib/constants";
import { listEnquiries } from "@/lib/data/enquiries";
import { formatDate, param } from "@/lib/format";

export default async function AdminEnquiries({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireUser("admin");
  const sp = await searchParams;
  const f = { status: param(sp, "status"), audience: param(sp, "audience") };
  const list = await listEnquiries(f);

  return (
    <>
      <PageHead title="Enquiries" sub="Messages from the contact form on the public website." />
      <FilterBar
        path="/admin/enquiries"
        filters={[
          { name: "status", label: "Status", options: ENQUIRY_STATUSES, value: f.status, statusLabels: true },
          { name: "audience", label: "From", options: ["employee", "employer"], value: f.audience },
        ]}
      />
      <p className="result-count">{list.length} {list.length === 1 ? "enquiry" : "enquiries"}</p>
      {list.length ? (
        <div className="enquiry-list">
          {list.map((e) => (
            <article className="panel enquiry" key={e.id}>
              <div className="panel-head">
                <h2>{e.name}{e.company && <span className="muted"> · {e.company}</span>}</h2>
                <Badge status={e.status} />
              </div>
              <p className="enquiry-meta">
                <span className={`tag tag-${e.audience}`}>{e.audience === "employer" ? "Employer" : "Employee"}</span>
                {formatDate(e.created_at)}
                {e.phone && <> · <a href={`tel:${e.phone}`}>{e.phone}</a></>}
                {e.email && <> · <a href={`mailto:${e.email}`}>{e.email}</a></>}
                {e.country && <> · {e.country}</>}
                {e.topic && <> · {e.topic}</>}
              </p>
              {e.message && <p className="prewrap">{e.message}</p>}
              <div className="enquiry-actions">
                <StatusButtons action={changeEnquiryStatus} id={e.id} current={e.status}
                  options={ENQUIRY_STATUSES.map((s) => ({ value: s, label: `Mark ${STATUS_LABEL[s].toLowerCase()}` }))} />
                <form action={removeEnquiry}>
                  <input type="hidden" name="id" value={e.id} />
                  <ConfirmButton message="Delete this enquiry?" className="link-btn danger">Delete</ConfirmButton>
                </form>
              </div>
            </article>
          ))}
        </div>
      ) : <p className="empty panel">No enquiries.</p>}
    </>
  );
}
