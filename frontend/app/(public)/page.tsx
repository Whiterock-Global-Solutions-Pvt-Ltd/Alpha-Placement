import { Hero } from "@/components/public/Intro";
import Destinations from "@/components/public/Destinations";
import Services from "@/components/public/Services";
import { Process } from "@/components/public/Study";
import { Industries } from "@/components/public/JobsPage";
import PortalChooser from "@/components/public/PortalChooser";
import { Employers } from "@/components/public/Split";
import Insights from "@/components/public/Insights";
import { Faq, Contact } from "@/components/public/Contact";
import { COUNTRIES } from "@/data/countries";
import { publishedCountByIndustry } from "@/lib/data/jobs";

export default async function Home() {
  const counts = await publishedCountByIndustry();
  return (
    <>
      <Hero />
      <Destinations stats={{ germany: COUNTRIES.germany.stats, ireland: COUNTRIES.ireland.stats, netherlands: COUNTRIES.netherlands.stats }} />
      <Services />
      <Process />
      <Industries counts={counts} compact />
      <PortalChooser />
      <Employers />
      <Insights />
      <a href="/employer/register" className="side-tab">Looking to hire?</a>
      <Faq />
      <Contact />
    </>
  );
}
