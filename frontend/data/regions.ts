/* The regions we recruit for, used by the hero country ticker (components/public/Intro.tsx)
   and the Destinations section (components/public/Destinations.tsx).
   Flags are SVGs in public/assets/images/flags/<code>.svg.
   Text is general guidance: rules change, so the current position is verified before every application. */
export type RegionId = "asia" | "middle-east" | "europe";

export type RegionCountry = {
  code: string;
  name: string;
  /** One or two sentences: the usual route and where the demand is. */
  text: string;
};

export type Region = {
  id: RegionId;
  name: string;
  heading: string;
  intro: string;
  /** The main points shown before "See all countries". */
  points: { title: string; text: string; color: "blue" | "green" | "grey" | "gold" }[];
  countries: RegionCountry[];
};

export const REGIONS: Region[] = [
  {
    id: "asia",
    name: "Asia",
    heading: "Asia: Structured Work Programmes",
    intro:
      "Ageing populations in East and Southeast Asia have opened structured routes for foreign workers, many run through official government-to-government programmes. Skills and language tests matter more here than in most regions.",
    points: [
      { color: "blue", title: "Government-to-government schemes", text: "Japan's Specified Skilled Worker programme and Korea's Employment Permit System recruit through official channels with set tests." },
      { color: "green", title: "Language is part of the application", text: "Most routes need a Japanese (JLPT / JFT-Basic) or Korean (EPS-TOPIK) language test, so preparation starts early." },
      { color: "grey", title: "Employer-sponsored passes", text: "Singapore, Malaysia and the Maldives issue work passes tied to a specific employer and job." },
      { color: "gold", title: "Close to home", text: "Short flights from Colombo and large Sri Lankan communities in every country." },
    ],
    countries: [
      { code: "jp", name: "Japan", text: "Specified Skilled Worker (SSW) visa for caregiving, food service, construction, manufacturing and more. Needs a skills test and a Japanese test." },
      { code: "kr", name: "South Korea", text: "Employment Permit System (E-9) for manufacturing, agriculture, fisheries and construction. Starts with the EPS-TOPIK exam." },
      { code: "sg", name: "Singapore", text: "Work Permit, S Pass or Employment Pass depending on skill and salary. The employer applies." },
      { code: "my", name: "Malaysia", text: "Employment Pass for professionals, and employer-sponsored passes for manufacturing, construction and plantations." },
      { code: "mv", name: "Maldives", text: "Employer-sponsored work permits for resorts and tourism, healthcare and construction." },
    ],
  },
  {
    id: "middle-east",
    name: "Middle East",
    heading: "Middle East: Employer-Sponsored Jobs",
    intro:
      "The Gulf is the largest destination for Sri Lankan workers. Jobs are employer-sponsored: the employer arranges the work visa, and many contracts include accommodation, transport or allowances.",
    points: [
      { color: "blue", title: "The employer sponsors your visa", text: "A confirmed job offer comes first. The employer then arranges the work visa and residence permit." },
      { color: "green", title: "SLBFE registration", text: "Sri Lankans going abroad for work register with the Sri Lanka Bureau of Foreign Employment before departure. We guide you through it." },
      { color: "grey", title: "Little or no income tax", text: "Most Gulf countries charge no personal income tax on salaries." },
      { color: "gold", title: "Contract checks", text: "We check the employer, salary, hours and benefits in writing before you sign." },
    ],
    countries: [
      { code: "ae", name: "UAE", text: "Employer-sponsored work permit and residence visa. Strong demand in hospitality, construction, retail and healthcare." },
      { code: "sa", name: "Saudi Arabia", text: "Large national projects drive demand in construction, engineering, hospitality and healthcare. Employer-sponsored work visa." },
      { code: "qa", name: "Qatar", text: "Work visa and residence permit (QID) through the employer. Construction, facilities, hospitality and security roles." },
      { code: "kw", name: "Kuwait", text: "Employer-sponsored work visa. Healthcare, hospitality, oil and gas, and service roles." },
      { code: "om", name: "Oman", text: "Employer-sponsored work visa. Construction, hospitality, healthcare and logistics." },
      { code: "bh", name: "Bahrain", text: "Work permits issued through the LMRA. Hospitality, healthcare, retail and construction." },
    ],
  },
  {
    id: "europe",
    name: "Europe",
    heading: "Europe: Long-Term Careers",
    intro:
      "EU countries offer long-term routes with clear rules, family options and paths to permanent residence. Your qualification, job offer and salary decide which route fits.",
    points: [
      { color: "blue", title: "EU Blue Card", text: "For highly qualified roles with a salary threshold, available in most EU countries." },
      { color: "green", title: "A path to settle", text: "Many routes lead to permanent residence and let your family join you." },
      { color: "grey", title: "Recognition first", text: "Degrees and vocational certificates often need official recognition before the visa, especially in Germany." },
      { color: "gold", title: "Employer-led work permits", text: "In Poland, Romania, Croatia and Malta the employer applies for the work permit, opening roles that need no degree." },
    ],
    countries: [
      { code: "de", name: "Germany", text: "EU Blue Card, Skilled Worker visa and Opportunity Card. Healthcare, engineering, IT and skilled trades." },
      { code: "ie", name: "Ireland", text: "Critical Skills and General Employment Permits. Healthcare, software, engineering and chefs." },
      { code: "nl", name: "Netherlands", text: "Highly Skilled Migrant, EU Blue Card and Single Permit. Healthcare, technicians, ICT and logistics." },
      { code: "pl", name: "Poland", text: "The employer applies for a work permit. Manufacturing, construction, logistics and hospitality." },
      { code: "ro", name: "Romania", text: "The employer obtains a work authorisation, then you apply for a long-stay work visa. Construction, manufacturing and hospitality." },
      { code: "hr", name: "Croatia", text: "The employer applies for a stay-and-work permit. Tourism, construction and shipbuilding." },
      { code: "mt", name: "Malta", text: "Single Permit through Identità. Hospitality, healthcare and IT." },
    ],
  },
];

export const REGION_IDS = REGIONS.map((r) => r.id);
