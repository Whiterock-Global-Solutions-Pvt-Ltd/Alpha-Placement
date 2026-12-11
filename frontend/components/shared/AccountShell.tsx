import { logout } from "@/actions/auth";
import { HOME_PATH, type SessionUser } from "@/lib/auth";
import Header from "../public/Header";
import Footer from "../public/Footer";
import AccountNav, { type NavGroup } from "./AccountNav";
import Icon from "./Icon";

/* The frame around employee and employer portal pages. They stay inside the website: the normal
   header and footer, with the account menu as a card on the left and the page on the right.
   (The admin panel keeps its own full-screen PortalShell.) */

const AREA = { employee: "Employee account", employer: "Employer account", admin: "Admin" } as const;

export default function AccountShell({ user, groups, children }: { user: SessionUser; groups: NavGroup[]; children: React.ReactNode }) {
  return (
    <div className="account-wide">
      <Header account={{ name: user.name, href: HOME_PATH[user.role] }} />
      <div className={`account-page account-${user.role}`}>
        <div className="container account-grid">
          <aside className="account-side">
            <div className="account-hello">
              <span className="account-avatar" aria-hidden="true">{user.name.trim().charAt(0).toUpperCase()}</span>
              <span className="account-who">
                <small>{AREA[user.role]}</small>
                <b>{user.name}</b>
              </span>
            </div>
            <AccountNav groups={groups} />
            <form action={logout} className="account-logout">
              <button type="submit"><Icon name="left" /> Log out</button>
            </form>
          </aside>
          <main className="account-main">{children}</main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
