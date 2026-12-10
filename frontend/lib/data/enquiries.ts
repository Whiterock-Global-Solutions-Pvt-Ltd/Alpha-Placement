import "server-only";
import { all, run } from "../db";
import type { EnquiryStatus } from "../constants";

/* Messages sent through the public contact form. */

export type Enquiry = {
  id: number; audience: string; name: string; company: string; email: string; phone: string; country: string;
  topic: string; message: string; status: EnquiryStatus; created_at: string;
};

export function createEnquiry(e: Omit<Enquiry, "id" | "status" | "created_at">) {
  run(
    "INSERT INTO enquiries (audience, name, company, email, phone, country, topic, message) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    e.audience, e.name, e.company, e.email, e.phone, e.country, e.topic, e.message
  );
}

export function listEnquiries(f: { status?: string; audience?: string } = {}) {
  const where: string[] = [];
  const args: string[] = [];
  if (f.status) { where.push("status = ?"); args.push(f.status); }
  if (f.audience) { where.push("audience = ?"); args.push(f.audience); }
  return all<Enquiry>(`SELECT * FROM enquiries ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY created_at DESC, id DESC`, ...args);
}

export function setEnquiryStatus(id: number, status: EnquiryStatus) {
  run("UPDATE enquiries SET status = ? WHERE id = ?", status, id);
}

export function deleteEnquiry(id: number) {
  run("DELETE FROM enquiries WHERE id = ?", id);
}
