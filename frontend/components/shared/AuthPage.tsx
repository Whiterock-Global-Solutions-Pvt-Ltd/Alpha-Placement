import Link from "next/link";
import Header from "../public/Header";
import Footer from "../public/Footer";
import Icon, { type IconName } from "./Icon";

/* Layout of the log-in and sign-up pages: employee and employer pages sit inside the public
   website (header and footer); the admin log-in is a plain card. */

type Who = "employee" | "employer" | "admin";

const POINTS: Record<"employee" | "employer", { icon: IconName; text: string }[]> = {
  employee: [
    { icon: "brief", text: "See verified overseas vacancies in your industry" },
    { icon: "check", text: "Apply with your saved profile in one step" },
    { icon: "clip", text: "Follow every application from review to offer" },
    { icon: "shield", text: "No fees to register. We never guarantee visas" },
  ],
  employer: [
    { icon: "users", text: "Post vacancies for screened, qualified candidates" },
    { icon: "check", text: "Every vacancy checked for an eligible permit route" },
    { icon: "chart", text: "Track applicants for each role" },
    { icon: "shield", text: "Ethical recruitment: no fees charged to candidates" },
  ],
};

export default function AuthPage({ who, mode, title, sub, children }: {
  who: Who; mode: "login" | "register"; title: string; sub: string; children: React.ReactNode;
}) {
  if (who === "admin") {
    return (
      <main className="auth-page auth-admin">
        <div className="auth-card auth-card-sm">
          <Link href="/" className="auth-back">← Back to website</Link>
          <h1>{title}</h1>
          <p className="auth-sub">{sub}</p>
          {children}
        </div>
      </main>
    );
  }

  const other = who === "employee" ? "employer" : "employee";
  return (
    <>
      <Header />
      <main className="auth-page">
        <div className="container auth-grid">
          <aside className="auth-side">
            <p className="eyebrow">{who === "employee" ? "For job seekers" : "For employers"}</p>
            <h2>{who === "employee" ? "Your overseas career, in one place." : "Hire skilled staff, ethically."}</h2>
            <ul className="auth-points">
              {POINTS[who].map((p) => <li key={p.text}><Icon name={p.icon} />{p.text}</li>)}
            </ul>
            <p className="auth-switch-who">
              {who === "employee" ? "Are you hiring?" : "Looking for a job?"}{" "}
              <Link href={`/${other}/${mode}`}>{mode === "login" ? "Log in" : "Register"} as {other === "employee" ? "an employee" : "an employer"}</Link>
            </p>
          </aside>
          <div className={`auth-card${mode === "register" ? " auth-card-wide" : ""}`}>
            <div className="auth-tabs">
              <Link href={`/${who}/login`} className={mode === "login" ? "on" : ""} aria-current={mode === "login" ? "page" : undefined}>Log in</Link>
              <Link href={`/${who}/register`} className={mode === "register" ? "on" : ""} aria-current={mode === "register" ? "page" : undefined}>Register</Link>
            </div>
            <h1>{title}</h1>
            <p className="auth-sub">{sub}</p>
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
