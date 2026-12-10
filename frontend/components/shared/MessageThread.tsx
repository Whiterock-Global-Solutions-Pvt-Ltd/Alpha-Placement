import { formatDateTime } from "@/lib/format";
import type { Message } from "@/lib/data/messages";

/* The messages of one thread, oldest first. The viewer's own messages sit on the right. */
export default function MessageThread({ messages, viewer }: { messages: Message[]; viewer: "admin" | "user" }) {
  return (
    <ol className="thread" aria-label="Messages">
      {messages.map((m) => {
        const mine = viewer === "admin" ? m.from_admin : !m.from_admin;
        return (
          <li key={m.id} className={`msg${mine ? " msg-mine" : ""}${m.from_admin ? " msg-team" : ""}`}>
            <div className="msg-head">
              <b>{mine ? "You" : m.sender_name}</b>
              <time dateTime={m.created_at}>{formatDateTime(m.created_at)}</time>
            </div>
            <p className="prewrap">{m.body}</p>
            {mine && <small className="msg-read">{m.read_at ? `Read ${formatDateTime(m.read_at)}` : "Not read yet"}</small>}
          </li>
        );
      })}
    </ol>
  );
}
