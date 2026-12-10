import type { Metadata } from "next";
import { ServicesHero, ServiceAreas, Pathways, Sectors, HowWeWork, Prepare, ServicesCta } from "@/components/public/ServicesPage";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

export const metadata: Metadata = {
  title: "Visa Services | Alpha Placement",
  description:
    "Skilled worker visas, professional careers and ethical employer recruitment for Germany, Ireland and the Netherlands, from Colombo, Sri Lanka.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceAreas />
      <Pathways />
      <Sectors />
      <HowWeWork />
      <Prepare />
      <ServicesCta />
      <RevealOnScroll />
    </>
  );
}
