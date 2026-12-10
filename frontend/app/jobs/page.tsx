import type { Metadata } from "next";
import Header from "@/components/Header";
import { JobsHero, HowToApply } from "@/components/JobsPage";
import Jobs from "@/components/Jobs";
import { Contact } from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Overseas Jobs | Alpha Placement",
  description:
    "Skilled and professional jobs abroad with verified employers. Filter by country, sector and visa route, then enquire for a free assessment.",
};

export default function JobsPage() {
  return (
    <>
      <Header />
      <main>
        <JobsHero />
        <Jobs />
        <HowToApply />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
