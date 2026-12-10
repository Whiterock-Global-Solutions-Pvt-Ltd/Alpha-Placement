import "server-only";
import { api } from "../api";

export type AdminStats = {
  employees: number; employers: number; unverifiedEmployers: number; publishedJobs: number; pendingJobs: number;
  applications: number; newApplications: number; newEnquiries: number; unreadMessages: number;
};

/** Counts for the admin dashboard and the badges in the admin menu. */
export function adminStats() {
  return api<AdminStats>("/admin/stats/");
}
