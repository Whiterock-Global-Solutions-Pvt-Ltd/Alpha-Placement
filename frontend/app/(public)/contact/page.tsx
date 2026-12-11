import type { Metadata } from "next";
import { Faq, Contact } from "@/components/public/Contact";
import ContactHero from "@/components/public/ContactHero";

export const metadata: Metadata = {
  title: "Contact Us | Alpha Placement",
  description: "Book a free consultation or send a hiring request to Alpha Placement.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <Contact />
      <Faq />
    </>
  );
}
