import type { Metadata } from "next";
import AccountShell from "@/components/shared/AccountShell";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Employee Portal | Alpha Placement", robots: { index: false } };

export default async function EmployeeLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("employee");
  return (
    <AccountShell
      user={user}
      groups={[
        { items: [{ href: "/employee", label: "Dashboard", icon: "home" }] },
        { title: "Your jobs", items: [
          { href: "/employee/jobs", label: "Find jobs", icon: "search" },
          { href: "/employee/applications", label: "My applications", icon: "clip" },
        ] },
        { title: "Messages", items: [
          { href: "/employee/messages", label: "Messages", icon: "mail", count: user.unread_messages },
        ] },
        { title: "Your details", items: [
          { href: "/employee/profile", label: "Profile & password", icon: "user" },
        ] },
      ]}
    >
      {children}
    </AccountShell>
  );
}
