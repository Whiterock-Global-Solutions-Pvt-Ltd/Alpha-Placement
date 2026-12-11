import type { Metadata } from "next";
import AccountShell from "@/components/shared/AccountShell";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Employer Portal | Alpha Placement", robots: { index: false } };

export default async function EmployerLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser("employer");
  return (
    <AccountShell
      user={user}
      groups={[
        { items: [{ href: "/employer", label: "Dashboard", icon: "home" }] },
        { title: "Vacancies", items: [
          { href: "/employer/vacancies", label: "My vacancies", icon: "brief" },
          { href: "/employer/vacancies/new", label: "Post a vacancy", icon: "plus" },
        ] },
        { title: "Messages", items: [
          { href: "/employer/messages", label: "Messages", icon: "mail", count: user.unread_messages },
        ] },
        { title: "Your company", items: [
          { href: "/employer/profile", label: "Company profile", icon: "bank" },
        ] },
      ]}
    >
      {children}
    </AccountShell>
  );
}
