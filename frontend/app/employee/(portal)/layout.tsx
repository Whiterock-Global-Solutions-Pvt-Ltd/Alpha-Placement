import type { Metadata } from "next";
import PortalShell from "@/components/shared/PortalShell";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Employee Portal | Alpha Placement", robots: { index: false } };

export default async function EmployeeLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("employee");
  return (
    <PortalShell
      user={user}
      nav={[
        { href: "/employee", label: "Dashboard", icon: "home" },
        { href: "/employee/jobs", label: "Find jobs", icon: "search" },
        { href: "/employee/applications", label: "My applications", icon: "clip" },
        { href: "/employee/messages", label: "Messages", icon: "mail", count: user.unread_messages },
        { href: "/employee/profile", label: "My profile", icon: "user" },
      ]}
    >
      {children}
    </PortalShell>
  );
}
