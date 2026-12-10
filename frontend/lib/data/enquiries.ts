import "server-only";
import { api, apiList } from "../api";
import type { EnquiryStatus } from "../constants";

/* Messages sent through the public contact form. */

export type Enquiry = {
  id: number; audience: string; name: string; company: string; email: string; phone: string; country: string;
  topic: string; message: string; status: EnquiryStatus; created_at: string;
};

export async function createEnquiry(e: Omit<Enquiry, "id" | "status" | "created_at">) {
  await api("/enquiries/", { method: "POST", body: e });
}

export function listEnquiries(f: { status?: string; audience?: string } = {}) {
  return apiList<Enquiry>("/admin/enquiries/", f);
}

export async function setEnquiryStatus(id: number, status: EnquiryStatus) {
  await api(`/admin/enquiries/${id}/`, { method: "PATCH", body: { status } });
}

export async function deleteEnquiry(id: number) {
  await api(`/admin/enquiries/${id}/`, { method: "DELETE" });
}
