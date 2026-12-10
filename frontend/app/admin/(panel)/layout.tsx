import type { Metadata } from "next";
import PortalShell from "@/components/shared/PortalShell";
import { requireUser } from "@/lib/auth";
import { adminStats } from "@/lib/data/stats";

export const metadata: Metadata = { title: "Admin | Alpha Placement", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("admin");
  const s = await adminStats();
  return (
    <PortalShell
      user={user}
      nav={[
        { href: "/admin", label: "Dashboard", icon: "home" },
        { href: "/admin/jobs", label: "Jobs", icon: "brief", count: s.pendingJobs },
        { href: "/admin/employees", label: "Employees", icon: "users" },
        { href: "/admin/employers", label: "Employers", icon: "bank", count: s.unverifiedEmployers },
        { href: "/admin/applications", label: "Applications", icon: "clip", count: s.newApplications },
        { href: "/admin/messages", label: "Messages", icon: "mail", count: s.unreadMessages },
        { href: "/admin/enquiries", label: "Enquiries", icon: "inbox", count: s.newEnquiries },
        { href: "/admin/account", label: "My account", icon: "lock" },
      ]}
    >
      {children}
    </PortalShell>
  );
}
