"use client";

import { useRef, useState } from "react";
import { sendAdminReply, sendMessage, sendReply, startThread } from "@/actions/messages";
import { Notice, Submit, useForm } from "./form-kit";

/* Forms for writing messages. */

/** Reply inside a thread. The admin and the portals use different actions. */
export function ReplyForm({ id, admin }: { id: number; admin?: boolean }) {
  const { state, formAction, pending } = useForm(admin ? sendAdminReply : sendReply);
  return (
    <form action={formAction} className="ap-form reply-form">
      {state?.error && <Notice state={state} />}
      <input type="hidden" name="id" value={id} />
      <label>Your reply<textarea name="body" rows={4} required maxLength={5000} /></label>
      <Submit pending={pending}>Send reply</Submit>
    </form>
  );
}

/** An employee or employer starts a conversation with the team. */
export function StartThreadForm({ jobId, subject }: { jobId?: number; subject?: string }) {
  const { state, formAction, pending, v } = useForm(startThread, { subject, job_id: jobId });
  return (
    <form action={formAction} className="ap-form">
      <Notice state={state} />
      <input type="hidden" name="job_id" value={v("job_id")} />
      <label>Subject<input name="subject" defaultValue={v("subject")} required maxLength={160} /></label>
      <label>Message<textarea name="body" rows={7} defaultValue={v("body")} required maxLength={5000} /></label>
      <Submit pending={pending}>Send message</Submit>
    </form>
  );
}

export type Person = { id: number; label: string; group: "Employees" | "Employers"; search: string };

/** Admin: send one message to one or many people. Each person gets their own private thread. */
export function AdminSendForm({ people, selected, jobs, jobId, subject, body, filter = "" }: {
  people: Person[]; selected: number[]; jobs: { id: number; title: string }[];
  jobId?: number; subject?: string; body?: string; filter?: string;
}) {
  const { state, formAction, pending, v } = useForm(sendMessage, { subject, body, job_id: jobId });
  const [query, setQuery] = useState(filter);
  const [count, setCount] = useState(selected.length);
  const list = useRef<HTMLSelectElement>(null);
  const q = query.trim().toLowerCase();
  const shows = (p: Person) => !q || p.search.toLowerCase().includes(q);
  const countSelected = () => setCount(list.current ? list.current.selectedOptions.length : 0);
  const selectShown = (on: boolean) => {
    for (const o of Array.from(list.current?.options ?? [])) if (!o.hidden) o.selected = on;
    countSelected();
  };

  return (
    <form action={formAction} className="ap-form">
      <Notice state={state} />
      <fieldset className="recipient-picker">
        <legend>To <small>({count} chosen)</small></legend>
        <div className="recipient-tools">
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter by name, email, occupation, industry or country" aria-label="Filter people" />
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => selectShown(true)}>Choose all shown</button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => selectShown(false)}>Clear shown</button>
        </div>
        <select ref={list} name="user_ids" multiple size={12} defaultValue={selected.map(String)} onChange={countSelected} aria-label="Recipients">
          {(["Employees", "Employers"] as const).map((group) => (
            <optgroup key={group} label={group}>
              {people.filter((p) => p.group === group).map((p) => (
                <option key={p.id} value={p.id} hidden={!shows(p)}>{p.label}</option>
              ))}
            </optgroup>
          ))}
        </select>
        <small className="muted">Hold Ctrl (Cmd on Mac) to choose several people. Each person receives a private copy and can reply only to you.</small>
      </fieldset>
      <label>About a job <small>(optional)</small>
        <select name="job_id" defaultValue={v("job_id")} key={v("job_id")}>
          <option value="">No specific job</option>
          {jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}
        </select>
      </label>
      <label>Subject<input name="subject" defaultValue={v("subject")} required maxLength={160} /></label>
      <label>Message<textarea name="body" rows={9} defaultValue={v("body")} required maxLength={5000} /></label>
      <Submit pending={pending}>Send message</Submit>
    </form>
  );
}
