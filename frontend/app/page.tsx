import Header from "@/components/Header";
import { Hero, Stats, About, Values } from "@/components/Intro";
import Services from "@/components/Services";
import Destinations from "@/components/Destinations";
import { Students, Employers } from "@/components/Split";
import { Study, Process } from "@/components/Study";
import Jobs from "@/components/Jobs";
import Insights from "@/components/Insights";
import { Faq, Contact } from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Values />
        <Services />
        <Destinations />
        <Students />
        <Study />
        <Process />
        <Jobs />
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
