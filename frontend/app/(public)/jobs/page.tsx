import type { Metadata } from "next";
import { JobsHero, Industries, HowToApply } from "@/components/public/JobsPage";
import PortalChooser from "@/components/public/PortalChooser";
import { publishedCountByIndustry } from "@/lib/data/jobs";

export const metadata: Metadata = {
  title: "Overseas Jobs by Industry | Alpha Placement",
  description:
    "Skilled jobs abroad in healthcare, engineering, industry, IT, logistics and hospitality. Register for free to see vacancies and apply.",
};

export default async function JobsPage() {
  const counts = await publishedCountByIndustry();
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return (
    <>
      <JobsHero total={total} />
      <Industries counts={counts} />
      <HowToApply />
      <PortalChooser />
    </>
  );
}
