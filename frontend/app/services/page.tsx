import type { Metadata } from "next";
import Header from "@/components/Header";
import { ServicesHero, ServiceAreas, Pathways, Sectors, HowWeWork, Prepare, ServicesCta } from "@/components/ServicesPage";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Our Services | Alpha Placement",
  description:
    "Overseas education, skilled worker placement, professional careers and ethical employer recruitment for Germany, Ireland and the Netherlands, from Colombo, Sri Lanka.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <ServicesHero />
        <ServiceAreas />
        <Pathways />
        <Sectors />
        <HowWeWork />
        <Prepare />
        <ServicesCta />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}
