import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead } from "./PortalShell";
import ThreadList from "./ThreadList";
import MessageThread from "./MessageThread";
import { ReplyForm, StartThreadForm } from "./message-forms";
import { getOpenJob } from "@/lib/data/jobs";
import { getMyConversation, listMyConversations } from "@/lib/data/messages";

/* Messages pages of the employee and employer portals (same layout for both). */

type Role = "employee" | "employer";

export async function MyMessagesPage({ role }: { role: Role }) {
  const threads = await listMyConversations();
  return (
    <>
      <PageHead title="Messages" sub="Your private conversations with the Alpha Placement team.">
        <Link href={`/${role}/messages/new`} className="btn btn-primary btn-sm">New message</Link>
      </PageHead>
      <section className="panel">
        <ThreadList threads={threads} base={`/${role}/messages`} empty="No messages yet. Our team will write to you here about jobs and next steps." />
      </section>
    </>
  );
}

export async function MyThreadPage({ role, id }: { role: Role; id: number }) {
  const c = await getMyConversation(id);
  if (!c) notFound();
  const about = c.job_id && c.job_title
    ? <>About {role === "employee" ? <Link href={`/employee/jobs/${c.job_id}`}>{c.job_title}</Link> : c.job_title}</>
    : "With the Alpha Placement team";
  return (
    <>
      <p className="back-link"><Link href={`/${role}/messages`}>← All messages</Link></p>
      <PageHead title={c.subject} sub={about} />
      <section className="panel">
        <MessageThread messages={c.messages} viewer="user" />
        <ReplyForm id={c.id} />
      </section>
    </>
  );
}

export async function NewThreadPage({ role, jobId }: { role: Role; jobId?: number }) {
  const job = role === "employee" && jobId ? await getOpenJob(jobId) : undefined;
  return (
    <>
      <p className="back-link"><Link href={`/${role}/messages`}>← All messages</Link></p>
      <PageHead title="New message" sub="Write to the Alpha Placement team. We usually reply within one working day." />
      <section className="panel">
        <StartThreadForm jobId={job?.id} subject={job ? `Question about: ${job.title}` : undefined} />
      </section>
    </>
  );
}
