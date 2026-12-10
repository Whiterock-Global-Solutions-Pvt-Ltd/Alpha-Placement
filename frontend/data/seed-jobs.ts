/* =====================================================================
   STARTER JOBS
   Loaded into the database once, when it is first created, so the
   employee portal is not empty. After that, manage jobs in the admin
   area (/admin/jobs). These are EXAMPLES: replace them with verified
   vacancies before going live.
   ===================================================================== */
export type SeedJob = {
  title: string;
  country: string;
  location: string;
  industry: string; // must be a name from data/industries.ts
  route: string;
  contract: string;
  salary: string;
  description: string;
  requirements: string[];
};

export const SEED_JOBS: SeedJob[] = [
  {
    title: "Registered Nurse",
    country: "Germany", location: "Bavaria, Germany", industry: "Healthcare",
    route: "Skilled Worker Visa", contract: "Permanent",
    salary: "€42,000 – €58,000 per year",
    description: "Hospitals and care providers in Bavaria are recruiting qualified nurses. Your nursing qualification must be recognised in Germany before you can work as a registered nurse.",
    requirements: ["Nursing degree or diploma and recognition (Anerkennung)", "German B1–B2 language level"],
  },
  {
    title: "Mechanical Engineer",
    country: "Germany", location: "North Rhine-Westphalia, Germany", industry: "Engineering & Construction",
    route: "EU Blue Card", contract: "Permanent",
    salary: "€55,000 – €79,000 per year",
    description: "Industrial and manufacturing employers need engineers for design, maintenance and production roles. A recognised degree and a qualifying salary are required for the Blue Card.",
    requirements: ["Recognised engineering degree", "English B2 or German B1+ depending on the employer"],
  },
  {
    title: "Electrician",
    country: "Germany", location: "Baden-Württemberg, Germany", industry: "Engineering & Construction",
    route: "Skilled Worker Visa", contract: "Permanent",
    salary: "€38,000 – €52,000 per year",
    description: "Construction and industrial firms are looking for qualified electricians. Your vocational training must be comparable to German training (recognition via IHK/HWK).",
    requirements: ["2+ year vocational qualification", "German B1 language level"],
  },
  {
    title: "Software Developer",
    country: "Ireland", location: "Dublin, Ireland", industry: "IT & Software",
    route: "Critical Skills Permit", contract: "Permanent",
    salary: "From €40,904 per year",
    description: "Software development is on Ireland's Critical Skills list. A relevant degree and a job offer at or above the permit salary threshold are required.",
    requirements: ["Relevant degree and 2+ years' experience", "Path to Stamp 4 after 21 months"],
  },
  {
    title: "Chef de Partie",
    country: "Ireland", location: "Cork, Ireland", industry: "Hospitality & Agri-food",
    route: "General Employment Permit", contract: "Permanent",
    salary: "From €36,605 per year",
    description: "Hotels and restaurants in the south-west recruit experienced chefs. Chef de partie roles need at least 2 years' relevant experience and are subject to quotas.",
    requirements: ["2+ years' experience as a chef", "Quota availability checked on application day"],
  },
  {
    title: "Truck Driver (CE)",
    country: "Netherlands", location: "Zeeland, Netherlands", industry: "Transport & Logistics",
    route: "Single Permit (GVVA)", contract: "Fixed term",
    salary: "Per Dutch collective agreement",
    description: "Logistics companies in Zeeland need professional drivers. Licence category, Code 95 and safety requirements are checked before any offer.",
    requirements: ["Valid CE licence and Code 95", "Basic English; Dutch is an advantage"],
  },
  {
    title: "Industrial Maintenance Technician",
    country: "Netherlands", location: "Eindhoven, Netherlands", industry: "Industrial & Technical",
    route: "Highly Skilled Migrant", contract: "Permanent",
    salary: "Market rate (IND threshold applies)",
    description: "High-tech manufacturers in Zuidoost-Brabant are hiring technicians for automation and maintenance. The employer must be an IND-recognised sponsor.",
    requirements: ["Technical degree or diploma with experience", "English B2"],
  },
];
