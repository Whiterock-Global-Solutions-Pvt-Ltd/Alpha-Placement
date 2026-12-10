/* Status values shared by the database, the portals and the admin area. Safe to import in client components. */

export const JOB_STATUSES = ["pending", "published", "closed", "rejected"] as const;
export type JobStatus = (typeof JOB_STATUSES)[number];

export const APP_STATUSES = ["submitted", "reviewing", "shortlisted", "interview", "offered", "placed", "rejected", "withdrawn"] as const;
export type AppStatus = (typeof APP_STATUSES)[number];

export const ENQUIRY_STATUSES = ["new", "contacted", "closed"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const USER_STATUSES = ["active", "suspended"] as const;
export type UserStatus = (typeof USER_STATUSES)[number];

export const ROLES = ["employee", "employer", "admin"] as const;
export type Role = (typeof ROLES)[number];

export const CONTRACTS = ["Permanent", "Fixed term", "Seasonal"] as const;
export const COMPANY_SIZES = ["1–10", "11–50", "51–250", "251–1,000", "1,000+"] as const;

/** Friendly labels for every status. */
export const STATUS_LABEL: Record<string, string> = {
  pending: "Awaiting review",
  published: "Published",
  closed: "Closed",
  rejected: "Not approved",
  submitted: "Submitted",
  reviewing: "Under review",
  shortlisted: "Shortlisted",
  interview: "Interview",
  offered: "Offer made",
  placed: "Placed",
  withdrawn: "Withdrawn",
  new: "New",
  contacted: "Contacted",
  active: "Active",
  suspended: "Suspended",
};
