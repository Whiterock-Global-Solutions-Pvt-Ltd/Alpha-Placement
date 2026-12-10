import type { Metadata } from "next";
import PortalShell from "@/components/shared/PortalShell";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Employer Portal | Alpha Placement", robots: { index: false } };

export default async function EmployerLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("employer");
  return (
    <PortalShell
      user={user}
      nav={[
        { href: "/employer", label: "Dashboard", icon: "home" },
        { href: "/employer/vacancies", label: "My vacancies", icon: "brief" },
        { href: "/employer/vacancies/new", label: "Post a vacancy", icon: "plus" },
        { href: "/employer/messages", label: "Messages", icon: "mail", count: user.unread_messages },
        { href: "/employer/profile", label: "Company profile", icon: "bank" },
      ]}
    >
      {children}
    </PortalShell>
  );
}
