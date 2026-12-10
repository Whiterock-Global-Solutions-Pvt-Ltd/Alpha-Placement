import type { Metadata } from "next";
import Header from "@/components/Header";
import { AboutHero, About, Offices, Values, BrandPromise, WhoWeHelp, Commitment, AboutCta } from "@/components/About";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "About Us | Alpha Placement",
  description:
    "Who we are, our vision, mission and values. Alpha Placement offers honest visa consultancy and ethical recruitment for skilled workers, professionals and employers.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <About />
        <Offices />
        <WhoWeHelp />
        <Values />
        <BrandPromise />
        <Commitment />
        <AboutCta />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}
