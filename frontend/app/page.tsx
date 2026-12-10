import Header from "@/components/Header";
import { Hero } from "@/components/Intro";
import { COUNTRIES } from "@/data/countries";
import Services from "@/components/Services";
import Destinations from "@/components/Destinations";
import { Employers } from "@/components/Split";
import { Process } from "@/components/Study";
import { JobsPreview } from "@/components/Jobs";
import Insights from "@/components/Insights";
import { Faq, Contact } from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Destinations
          stats={{ germany: COUNTRIES.germany.stats, ireland: COUNTRIES.ireland.stats, netherlands: COUNTRIES.netherlands.stats }}
        />
        <Services />
        <Process />
        <JobsPreview />
        <Employers />
        <Insights />
        <a href="#employers" className="side-tab">Looking to hire?</a>
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
