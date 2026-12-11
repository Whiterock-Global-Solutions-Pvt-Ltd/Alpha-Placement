import type { IconName } from "@/components/shared/Icon";

/* =====================================================================
   INDUSTRIES
   One list shared by the public Jobs page, the Services page, the
   portal forms and the admin job editor. Every job belongs to one
   industry, so rename one here only together with the jobs that use it.
   ===================================================================== */
export type Industry = { slug: string; name: string; icon: IconName; summary: string; roles: string[] };

export const INDUSTRIES: Industry[] = [
  {
    slug: "engineering", name: "Engineering & Skilled Trades", icon: "shield",
    summary: "Qualified engineers and skilled tradespeople for technical and building-services roles.",
    roles: ["Civil, mechanical & electrical engineers", "Electricians", "Plumbers & HVAC", "Welders & fitters"],
  },
  {
    slug: "construction", name: "Construction", icon: "home",
    summary: "Site, structural and finishing roles on residential, commercial and infrastructure projects.",
    roles: ["Site supervisors", "Carpenters & joiners", "Bricklayers & masons", "Scaffolders", "Quantity surveyors"],
  },
  {
    slug: "hospitality", name: "Hospitality", icon: "book",
    summary: "Experienced chefs, kitchen and hotel staff for hospitality employers.",
    roles: ["Chefs & cooks", "Kitchen staff", "Hotel & front-of-house staff"],
  },
  {
    slug: "healthcare", name: "Healthcare", icon: "heart",
    summary: "Hospitals, clinics and care providers recruiting qualified clinical staff.",
    roles: ["Registered nurses", "Doctors", "Pharmacists", "Physiotherapists", "Care workers"],
  },
  {
    slug: "industrial", name: "Automotive & Manufacturing", icon: "filter",
    summary: "Vehicle, production and maintenance roles in automotive and manufacturing industry.",
    roles: ["Automotive mechanics", "Mechatronics", "Production & process workers", "Maintenance technicians", "Metalworkers"],
  },
  {
    slug: "logistics", name: "Logistics & Transport", icon: "plane",
    summary: "Professional drivers, mechanics and logistics operations staff.",
    roles: ["HGV & bus drivers", "HGV mechanics", "Warehouse & logistics operations"],
  },
  {
    slug: "it", name: "IT & Technology", icon: "search",
    summary: "Development, infrastructure and data roles on critical skills lists.",
    roles: ["Software developers", "Cybersecurity", "Cloud & infrastructure", "Data engineers", "IT project managers"],
  },
];

export const INDUSTRY_NAMES = INDUSTRIES.map((i) => i.name);
export const DESTINATION_NAMES = ["Germany", "Ireland", "Netherlands"];
