import type { Metadata } from "next";
import Link from "next/link";
import PortalChooser from "@/components/public/PortalChooser";
import { getCurrentUser, HOME_PATH } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Log in or Register | Alpha Placement",
  description: "Employees and employers: create your free account or log in to your Alpha Placement portal.",
};

export default async function PortalPage() {
  const user = await getCurrentUser();
  return (
    <>
      <section className="page-hero page-hero-compact">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Log in or register</span>
          </nav>
          <h1>Welcome to <span className="grad">Alpha Placement.</span></h1>
          <p className="lead">Are you looking for work, or looking to hire? Choose below to create your free account or log in.</p>
          {user && (
            <p className="notice notice-ok portal-resume">
              You are logged in as {user.name}. <Link href={HOME_PATH[user.role]}>Go to your dashboard →</Link>
            </p>
          )}
        </div>
      </section>
      <PortalChooser heading={false} />
    </>
  );
}
