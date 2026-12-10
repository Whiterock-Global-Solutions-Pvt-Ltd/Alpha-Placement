import "server-only";
import { one } from "../db";

/** Counts for the admin dashboard and the badges in the admin menu. */
export function adminStats() {
  const n = (sql: string) => one<{ n: number }>(sql)?.n ?? 0;
  return {
    employees: n("SELECT COUNT(*) AS n FROM users WHERE role = 'employee'"),
    employers: n("SELECT COUNT(*) AS n FROM users WHERE role = 'employer'"),
    unverifiedEmployers: n("SELECT COUNT(*) AS n FROM employers WHERE verified = 0"),
    publishedJobs: n("SELECT COUNT(*) AS n FROM jobs WHERE status = 'published'"),
    pendingJobs: n("SELECT COUNT(*) AS n FROM jobs WHERE status = 'pending'"),
    applications: n("SELECT COUNT(*) AS n FROM applications"),
    newApplications: n("SELECT COUNT(*) AS n FROM applications WHERE status = 'submitted'"),
    newEnquiries: n("SELECT COUNT(*) AS n FROM enquiries WHERE status = 'new'"),
  };
}
