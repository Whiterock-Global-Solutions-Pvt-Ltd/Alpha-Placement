import type { Metadata } from "next";
import Link from "next/link";
import Destinations from "@/components/public/Destinations";
import { Contact } from "@/components/public/Contact";
import { COUNTRIES, COUNTRY_SLUGS } from "@/data/countries";

export const metadata: Metadata = {
  title: "Countries | Alpha Placement",
  description: "Work visa routes, salaries and in-demand sectors in Germany, Ireland and the Netherlands.",
};

export default function CountriesPage() {
  return (
    <>
      <section className="page-hero page-hero-compact">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Countries</span>
          </nav>
          <h1>Where you can <span className="grad">work abroad.</span></h1>
          <p className="lead">Compare the visa routes, salary thresholds and sectors in demand, then open a country guide for the full details.</p>
          <div className="country-links">
            {COUNTRY_SLUGS.map((slug) => (
              <Link key={slug} href={`/destinations/${slug}`} className="btn btn-ghost btn-sm">{COUNTRIES[slug].name} guide</Link>
            ))}
          </div>
        </div>
      </section>
      <Destinations stats={{ germany: COUNTRIES.germany.stats, ireland: COUNTRIES.ireland.stats, netherlands: COUNTRIES.netherlands.stats }} />
      <Contact />
    </>
  );
}
