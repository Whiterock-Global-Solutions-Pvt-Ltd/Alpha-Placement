import type { Metadata } from "next";
import Link from "next/link";
import { Faq, Contact } from "@/components/public/Contact";

export const metadata: Metadata = {
  title: "Contact Us | Alpha Placement",
  description: "Book a free consultation or send a hiring request to Alpha Placement.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero page-hero-compact">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact Us</span>
          </nav>
          <h1>Talk to <span className="grad">our team.</span></h1>
          <p className="lead">Whether you want to work abroad or hire skilled staff, send us a message and we will reply with honest advice.</p>
        </div>
      </section>
      <Contact />
      <Faq />
    </>
  );
}
