import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/shared/PortalShell";
import MessageThread from "@/components/shared/MessageThread";
import { ReplyForm } from "@/components/shared/message-forms";
import { requireUser } from "@/lib/auth";
import { getConversation } from "@/lib/data/messages";

export default async function AdminThread({ params }: { params: Promise<{ id: string }> }) {
  await requireUser("admin");
  const c = await getConversation(Number((await params).id));
  if (!c) notFound();
  const person = c.user_role === "employer" ? `/admin/employers/${c.user_id}` : `/admin/employees/${c.user_id}`;

  return (
    <>
      <p className="back-link"><Link href="/admin/messages">← All messages</Link></p>
      <PageHead
        title={c.subject}
        sub={<>
          With <Link href={person}>{c.company ?? c.user_name}</Link>
          {" "}({c.user_role}{c.company ? `, ${c.user_name}` : ""}) · <a href={`mailto:${c.user_email}`}>{c.user_email}</a>
          {c.job_id && <> · about <Link href={`/admin/jobs/${c.job_id}`}>{c.job_title}</Link></>}
        </>}
      />
      <section className="panel">
        <MessageThread messages={c.messages} viewer="admin" />
        <ReplyForm id={c.id} admin />
      </section>
    </>
  );
}
