import Link from "next/link";
import { PageHead } from "@/components/shared/PortalShell";
import FilterBar from "@/components/shared/FilterBar";
import ThreadList from "@/components/shared/ThreadList";
import { requireUser } from "@/lib/auth";
import { listConversations } from "@/lib/data/messages";
import { param } from "@/lib/format";

export default async function AdminMessages({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireUser("admin");
  const sp = await searchParams;
  const f = { q: param(sp, "q"), role: param(sp, "role"), show: param(sp, "show") };
  const threads = await listConversations({ q: f.q, role: f.role, unread: f.show === "unread" });
  const sent = Number(param(sp, "sent"));

  return (
    <>
      <PageHead title="Messages" sub="Private conversations with employees and employers. They read and answer them in their portal under Messages.">
        <Link href="/admin/messages/new" className="btn btn-primary btn-sm">New message</Link>
      </PageHead>
      {sent > 0 && <p className="notice notice-ok">Message sent to {sent} {sent === 1 ? "person" : "people"}. Each one has their own private conversation.</p>}
      <FilterBar
        path="/admin/messages"
        q={f.q}
        placeholder="Name, email, company or subject"
        filters={[
          { name: "role", label: "With", options: ["employee", "employer"], value: f.role },
          { name: "show", label: "Show", options: ["unread"], value: f.show },
        ]}
      />
      <section className="panel">
        <p className="result-count">{threads.length} {threads.length === 1 ? "conversation" : "conversations"}</p>
        <ThreadList threads={threads} base="/admin/messages" admin empty="No conversations match these filters." />
      </section>
    </>
  );
}
