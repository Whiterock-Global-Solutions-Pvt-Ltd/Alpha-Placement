import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Conversation } from "@/lib/data/messages";

/* A list of message threads. In the admin area it also shows who each thread is with. */
export default function ThreadList({ threads, base, admin, hidePerson, empty }: {
  threads: Conversation[]; base: string; admin?: boolean; hidePerson?: boolean; empty: string;
}) {
  if (!threads.length) return <p className="empty">{empty}</p>;
  const showPerson = admin && !hidePerson;
  return (
    <div className="table-wrap">
      <table className="data-table thread-table">
        <thead>
          <tr>
            {showPerson && <th>With</th>}
            <th>Conversation</th>
            <th>Last message</th>
            <th><span className="sr-only">Unread</span></th>
          </tr>
        </thead>
        <tbody>
          {threads.map((t) => (
            <tr key={t.id} className={t.unread ? "is-unread" : undefined}>
              {showPerson && (
                <td>
                  <span className={`tag tag-${t.user_role}`}>{t.user_role === "employer" ? "Employer" : "Employee"}</span>{" "}
                  <b>{t.company ?? t.user_name}</b>
                  <small>{t.company ? `${t.user_name} · ${t.user_email}` : t.user_email}</small>
                </td>
              )}
              <td>
                <Link href={`${base}/${t.id}`}>{t.subject}</Link>
                {t.job_title && <small>About: {t.job_title}</small>}
                <small className="thread-preview">
                  {t.last_from_admin === (admin ? true : false) ? "You: " : admin ? "" : "Alpha Placement: "}
                  {t.last_message}
                </small>
              </td>
              <td>{formatDate(t.last_message_at)}</td>
              <td>{t.unread > 0 && <span className="badge badge-new">{t.unread} new</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
