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
    slug: "healthcare", name: "Healthcare", icon: "heart",
    summary: "Hospitals, clinics and care providers recruiting qualified clinical staff.",
    roles: ["Registered nurses", "Doctors", "Pharmacists", "Physiotherapists", "Care workers"],
  },
  {
    slug: "engineering", name: "Engineering & Construction", icon: "shield",
    summary: "Design, site and building-services roles for qualified engineers and trades.",
    roles: ["Civil, mechanical & electrical engineers", "Electricians", "Plumbers & HVAC", "Welders", "Quantity surveyors"],
  },
  {
    slug: "industrial", name: "Industrial & Technical", icon: "filter",
    summary: "Manufacturing, automation and maintenance roles in high-tech industry.",
    roles: ["Mechatronics", "Automation", "Maintenance technicians", "Metalworkers", "Process engineers"],
  },
  {
    slug: "it", name: "IT & Software", icon: "search",
    summary: "Development, infrastructure and data roles on critical skills lists.",
    roles: ["Software developers", "Cybersecurity", "Cloud & infrastructure", "Data engineers", "IT project managers"],
  },
  {
    slug: "logistics", name: "Transport & Logistics", icon: "plane",
    summary: "Professional drivers, mechanics and logistics operations staff.",
    roles: ["HGV & bus drivers", "HGV mechanics", "Logistics operations"],
  },
  {
    slug: "hospitality", name: "Hospitality & Agri-food", icon: "book",
    summary: "Experienced chefs and skilled food-production and agricultural workers.",
    roles: ["Chefs & cooks", "Meat & food processing", "Dairy & horticulture"],
  },
];

export const INDUSTRY_NAMES = INDUSTRIES.map((i) => i.name);
export const DESTINATION_NAMES = ["Germany", "Ireland", "Netherlands"];
