import type { Metadata } from "next";
import Link from "next/link";
import Destinations from "@/components/public/Destinations";
import { Contact } from "@/components/public/Contact";
import { REGIONS } from "@/data/regions";

export const metadata: Metadata = {
  title: "Countries | Alpha Placement",
  description: "Work visa routes and job categories across Asia, the Middle East and Europe.",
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
          <p className="lead">Jobs across Asia, the Middle East and Europe. Pick a region to see its main routes and the countries we recruit for.</p>
          <div className="country-links">
            {REGIONS.map((r) => (
              <Link key={r.id} href={`#${r.id}`} className="btn btn-ghost btn-sm">{r.name}</Link>
            ))}
          </div>
        </div>
      </section>
      <Destinations />
      <Contact />
    </>
  );
}
