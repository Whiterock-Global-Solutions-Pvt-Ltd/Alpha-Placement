import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import {
  CountryHero, CountryStats, CountryOverview, CountryRoutes, CountrySectors, CountryRegions,
  CountryMoney, CountryProcess, CountryDocs, CountryFaq, OtherCountries, CountryCta,
} from "@/components/CountryPage";
import { COUNTRIES, COUNTRY_SLUGS, type CountrySlug } from "@/data/countries";

/* Country guides: /destinations/germany, /destinations/ireland and /destinations/netherlands. Any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return COUNTRY_SLUGS.map((country) => ({ country }));
}

const find = (slug: string) => (COUNTRY_SLUGS as string[]).includes(slug) ? COUNTRIES[slug as CountrySlug] : undefined;

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const c = find((await params).country);
  if (!c) return {};
  return { title: `${c.title} | Alpha Placement`, description: c.metaDescription };
}

export default async function CountryPage({ params }: { params: Promise<{ country: string }> }) {
  const c = find((await params).country);
  if (!c) notFound();

  return (
    <>
      <Header />
      <main>
        <CountryHero c={c} />
        <CountryStats c={c} />
        <CountryOverview c={c} />
        <CountryRoutes c={c} />
        <CountrySectors c={c} />
        <CountryRegions c={c} />
        <CountryMoney c={c} />
        <CountryProcess c={c} />
        <CountryDocs c={c} />
        <CountryFaq c={c} />
        <OtherCountries c={c} />
        <CountryCta c={c} />
      </main>
      <Footer />
      <RevealOnScroll />
    </>
  );
}
