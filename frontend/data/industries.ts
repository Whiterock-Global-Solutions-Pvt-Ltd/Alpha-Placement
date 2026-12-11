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
    slug: "construction", name: "Construction", icon: "hardhat",
    summary: "Site, building-services and engineering roles for qualified trades and engineers.",
    roles: ["Masons & carpenters", "Electricians", "Plumbers & HVAC", "Welders & steel fixers", "Civil engineers & surveyors"],
  },
  {
    slug: "hospitality", name: "Hospitality", icon: "chef",
    summary: "Hotels, resorts and restaurants hiring kitchen, service and front-office staff.",
    roles: ["Chefs & cooks", "Waiters & baristas", "Housekeeping", "Front office & reception", "Kitchen helpers"],
  },
  {
    slug: "healthcare", name: "Healthcare", icon: "medical",
    summary: "Hospitals, clinics and care providers recruiting qualified clinical and care staff.",
    roles: ["Registered nurses", "Caregivers", "Doctors", "Pharmacists", "Physiotherapists"],
  },
  {
    slug: "manufacturing", name: "Automotive & Manufacturing", icon: "gear",
    summary: "Factory, production and vehicle roles, from line work to skilled maintenance.",
    roles: ["Auto mechanics & technicians", "Machine operators", "Production workers", "Maintenance technicians", "Quality inspectors"],
  },
  {
    slug: "logistics", name: "Logistics & Transportation", icon: "truck",
    summary: "Professional drivers, warehouse and supply-chain operations staff.",
    roles: ["Heavy & light vehicle drivers", "Bus drivers", "Warehouse staff", "Forklift operators", "Logistics coordinators"],
  },
  {
    slug: "it", name: "IT & Technology", icon: "laptop",
    summary: "Development, infrastructure and data roles on critical skills lists.",
    roles: ["Software developers", "Cybersecurity", "Cloud & infrastructure", "Data engineers", "IT support"],
  },
];

export const INDUSTRY_NAMES = INDUSTRIES.map((i) => i.name);
export const DESTINATION_NAMES = ["Germany", "Ireland", "Netherlands"];
