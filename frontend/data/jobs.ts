/* =====================================================================
   JOB LISTINGS
   Edit this list to add, change or remove jobs. These are EXAMPLES:
   replace them with verified vacancies before publishing.
   ===================================================================== */
export type Job = {
  title: string;
  country: string;
  location: string;
  sector: string;
  route: string;
  contract: string;
  salary: string;
  desc: string;
  points: string[];
};

export const JOBS: Job[] = [
  {
    title: "Registered Nurse",
    country: "Germany", location: "Bavaria, Germany", sector: "Healthcare",
    route: "Skilled Worker Visa", contract: "Permanent",
    salary: "€42,000 – €58,000 per year",
    desc: "Hospitals and care providers in Bavaria are recruiting qualified nurses. Your nursing qualification must be recognised in Germany before you can work as a registered nurse.",
    points: ["Nursing degree or diploma and recognition (Anerkennung)", "German B1–B2 language level"],
  },
  {
    title: "Mechanical Engineer",
    country: "Germany", location: "North Rhine-Westphalia, Germany", sector: "Engineering",
    route: "EU Blue Card", contract: "Permanent",
    salary: "€55,000 – €79,000 per year",
    desc: "Industrial and manufacturing employers need engineers for design, maintenance and production roles. A recognised degree and a qualifying salary are required for the Blue Card.",
    points: ["Recognised engineering degree", "English B2 or German B1+ depending on the employer"],
  },
  {
    title: "Electrician",
    country: "Germany", location: "Baden-Württemberg, Germany", sector: "Skilled Trades",
    route: "Skilled Worker Visa", contract: "Permanent",
    salary: "€38,000 – €52,000 per year",
    desc: "Construction and industrial firms are looking for qualified electricians. Your vocational training must be comparable to German training (recognition via IHK/HWK).",
    points: ["2+ year vocational qualification", "German B1 language level"],
  },
  {
    title: "Software Developer",
    country: "Ireland", location: "Dublin, Ireland", sector: "IT & Software",
    route: "Critical Skills Permit", contract: "Permanent",
    salary: "From €40,904 per year",
    desc: "Software development is on Ireland's Critical Skills list. A relevant degree and a job offer at or above the permit salary threshold are required.",
    points: ["Relevant degree and 2+ years' experience", "Path to Stamp 4 after 21 months"],
  },
  {
    title: "Chef de Partie",
    country: "Ireland", location: "Cork, Ireland", sector: "Hospitality",
    route: "General Employment Permit", contract: "Permanent",
    salary: "From €36,605 per year",
    desc: "Hotels and restaurants in the south-west recruit experienced chefs. Chef de partie roles need at least 2 years' relevant experience and are subject to quotas.",
    points: ["2+ years' experience as a chef", "Quota availability checked on application day"],
  },
  {
    title: "Truck Driver (CE)",
    country: "Netherlands", location: "Zeeland, Netherlands", sector: "Logistics",
    route: "Single Permit (GVVA)", contract: "Fixed term",
    salary: "Per Dutch collective agreement",
    desc: "Logistics companies in Zeeland need professional drivers. Licence category, Code 95 and safety requirements are checked before any offer.",
    points: ["Valid CE licence and Code 95", "Basic English; Dutch is an advantage"],
  },
  {
    title: "Industrial Maintenance Technician",
    country: "Netherlands", location: "Eindhoven, Netherlands", sector: "Engineering",
    route: "Highly Skilled Migrant", contract: "Permanent",
    salary: "Market rate (IND threshold applies)",
    desc: "High-tech manufacturers in Zuidoost-Brabant are hiring technicians for automation and maintenance. The employer must be an IND-recognised sponsor.",
    points: ["Technical degree or diploma with experience", "English B2"],
  },
];
