import type { IconName } from "@/components/Icon";

/* Content for the country guide pages (app/destinations/[country]/page.tsx).
   Source: Alpha Placement research documents dated 8 December 2026 (Germany skilled worker brochure,
   Germany student visa guide, Ireland country research report, Netherlands proposal and recruitment brochure).
   Thresholds and fees change every year: check them against the official source before each update. */

export type CountrySlug = "germany" | "ireland" | "netherlands";

export type CountryRoute = {
  name: string;
  law?: string;
  figure: string;
  figureNote: string;
  forWho: string;
  points: string[];
  tag: "Study" | "Work" | "Job search" | "Visa" | "Other";
};

export type Country = {
  slug: CountrySlug;
  name: string;
  flag: string;
  title: string;
  metaDescription: string;
  headline: [string, string];
  lead: string;
  photos: { main: string; small: string };
  badge: { title: string; text: string };
  chips: [IconName, string][];
  stats: { value: string; label: string }[];
  overview: { heading: string; text: string[]; facts: [string, string][] };
  routes: CountryRoute[];
  sectorsTitle: string;
  sectors: { icon: IconName; title: string; roles: string; note?: string }[];
  sectorNote: string;
  regions: { name: string; detail: string; focus: string }[];
  regionNote: string;
  money: { title: string; intro: string; rows: [string, string][]; note: string };
  tracks: { title: string; icon: IconName; steps: [string, string][] }[];
  documents: { title: string; items: string[] }[];
  checks: { title: string; rows: [string, string][]; note: string };
  faq: [string, string][];
};

export const COUNTRIES: Record<CountrySlug, Country> = {
  germany: {
    slug: "germany",
    name: "Germany",
    flag: "flag-de",
    title: "Germany: Study, Skilled Work & Visa Guide",
    metaDescription:
      "Germany guide for Sri Lankan students and skilled workers: student visa, EU Blue Card, skilled worker visa, Opportunity Card, 2026 figures, documents and the Colombo application process.",
    headline: ["Build your future in", "Germany."],
    lead:
      "Europe's largest economy needs qualified people in healthcare, trades, engineering and IT, and its public universities charge no general tuition fees. We help you find the legal route that fits your qualifications.",
    photos: { main: "insight-2.jpg", small: "employer-person.jpg" },
    badge: { title: "6 legal routes", text: "Study, work and job search" },
    chips: [["cap", "Low or no tuition"], ["brief", "157 shortage groups"], ["visa", "Apply in Colombo"]],
    stats: [
      { value: "157", label: "occupation groups with shortages (Federal Employment Agency, 2025 analysis)" },
      { value: "33,980", label: "job listings on Make it in Germany (8 December 2026 snapshot)" },
      { value: "€50,700", label: "standard EU Blue Card salary threshold for 2026" },
      { value: "~3 months", label: "typical long-stay visa decision time at the German Embassy Colombo" },
    ],
    overview: {
      heading: "A skilled-worker country, not an unskilled-labour market",
      text: [
        "Under the Skilled Immigration Act (Fachkräfteeinwanderungsgesetz), Germany offers several routes for qualified professionals, vocational workers and students. The right route depends on your qualification, job offer, occupation, salary and recognition.",
        "Shortages are concentrated in skilled and regulated roles. Germany is not short of workers in every occupation, and some labourer, cleaner and customer-service groups have a surplus, so we focus on verifiable qualifications and genuine qualified vacancies.",
      ],
      facts: [
        ["Apply from", "German Embassy Colombo, via the Consular Services Portal"],
        ["Key law", "Residence Act §§16b, 18a, 18b, 18g, 20a, 16d"],
        ["Languages", "German for most jobs; English for many Master's and IT roles"],
        ["Check first", "Recognition Finder and anabin / ZAB for your qualification"],
      ],
    },
    routes: [
      {
        name: "Student Visa",
        law: "§16b",
        figure: "€11,904",
        figureNote: "per year in a blocked account",
        forWho: "Students admitted to a recognised German university or Studienkolleg.",
        points: [
          "Conditional or unconditional admission letter",
          "€992 a month released from the blocked account after arrival, or a scholarship or sponsor declaration",
          "Language certificate the programme asks for",
          "Work up to 140 full or 280 half days a year",
        ],
        tag: "Study",
      },
      {
        name: "EU Blue Card",
        law: "§18g",
        figure: "€50,700",
        figureNote: "gross a year (2026 standard)",
        forWho: "Graduates with an academic-level job offer.",
        points: [
          "Recognised or comparable degree",
          "€45,934.20 for shortage occupations and qualifying recent graduates",
          "IT specialists without a degree may qualify through experience",
          "Federal Employment Agency approval may apply",
        ],
        tag: "Work",
      },
      {
        name: "Skilled Worker Visa",
        law: "§18a / §18b",
        figure: "Job offer",
        figureNote: "for a specific qualified job",
        forWho: "Holders of a recognised vocational qualification or degree.",
        points: [
          "Recognised or comparable qualification",
          "The job must be qualified work, not auxiliary tasks only",
          "Licence to practise for regulated professions such as nursing",
        ],
        tag: "Work",
      },
      {
        name: "Opportunity Card",
        law: "§20a",
        figure: "€1,091",
        figureNote: "net a month in proven funds",
        forWho: "Qualified people who want to look for a job in Germany.",
        points: [
          "Job search for up to 12 months",
          "Degree or vocational training (normally 2+ years)",
          "German A1 or English B2 and at least 6 points",
          "Part-time work up to 20 hrs a week and trial work up to 2 weeks per employer",
        ],
        tag: "Job search",
      },
      {
        name: "Recognition Partnership",
        law: "§16d",
        figure: "German A2",
        figureNote: "minimum language level",
        forWho: "Workers whose qualification is still being recognised.",
        points: [
          "Enter and work while completing recognition",
          "Job offer and employer agreement needed",
          "Eligible qualification from your home country",
        ],
        tag: "Work",
      },
      {
        name: "Practical-Knowledge Route",
        law: "§6 BeschV",
        figure: "€45,934.20",
        figureNote: "salary a year (2026)",
        forWho: "Experienced workers in non-regulated occupations.",
        points: [
          "Vocational qualification (normally 2+ years) or degree recognised in your country",
          "At least 2 years of relevant experience",
          "Lower salary possible under a collective agreement",
        ],
        tag: "Work",
      },
    ],
    sectorsTitle: "Where Germany is hiring",
    sectors: [
      { icon: "heart", title: "Healthcare", roles: "Registered nurses, specialist nursing, doctors, medical and therapy professionals", note: "German B2 usually needed" },
      { icon: "shield", title: "Construction & Skilled Trades", roles: "Electricians, HVAC and plumbing, civil engineering, building finishing, surveying" },
      { icon: "filter", title: "Industrial & Technical", roles: "Mechatronics, automation, electrical engineering, metal construction, maintenance" },
      { icon: "plane", title: "Transport", roles: "Professional drivers and selected transport roles", note: "Licence rules apply" },
      { icon: "book", title: "Hospitality", roles: "Cooks and selected hotel roles" },
      { icon: "users", title: "Education & Social", roles: "Educators, teachers and social pedagogy", note: "Often regulated" },
    ],
    sectorNote:
      "A shortage occupation does not guarantee a job, visa or lower salary threshold. You must still meet the exact route, qualification, job and salary conditions.",
    regions: [
      { name: "Bavaria", detail: "7,362 listings", focus: "Automotive, engineering, manufacturing, healthcare" },
      { name: "North Rhine-Westphalia", detail: "6,216 listings", focus: "Industry, logistics, healthcare, construction" },
      { name: "Baden-Württemberg", detail: "5,699 listings", focus: "Engineering, automotive, metal, electrical trades" },
      { name: "Lower Saxony", detail: "5,294 listings", focus: "Industry, transport, agriculture and food, healthcare" },
      { name: "Hesse", detail: "3,813 listings", focus: "Logistics, IT, business services, healthcare" },
      { name: "Saxony", detail: "2,774 listings", focus: "Manufacturing, engineering, healthcare" },
    ],
    regionNote:
      "Listing counts are from the official Make it in Germany job board on 8 December 2026. They change often and do not show which employers sponsor Sri Lankan applicants.",
    money: {
      title: "Costs and figures for 2026",
      intro: "Plan your budget early. Most delays come from funds that are not ready when the appointment comes.",
      rows: [
        ["Student blocked account (Sperrkonto)", "€11,904 a year (€992 a month)"],
        ["Tuition at most public universities", "No general fees for standard Bachelor's and Master's"],
        ["Baden-Württemberg public universities", "€1,500 a semester for non-EU students"],
        ["Semester contribution", "€70 to €430 a semester"],
        ["Living costs", "About €900 to €1,200 a month"],
        ["National visa fee", "Generally €75"],
        ["Opportunity Card funds", "€1,091 net a month"],
        ["EU Blue Card salary", "€50,700, or €45,934.20 for shortage roles"],
      ],
      note: "Always check the latest threshold on the Consular Services Portal before you deposit money.",
    },
    tracks: [
      {
        title: "Skilled work route",
        icon: "brief",
        steps: [
          ["Assess your profile", "Qualification, occupation, experience, language and funds checked against each route."],
          ["Recognition & route check", "Anerkennung in Deutschland, anabin / ZAB and the Make it in Germany Quick Check."],
          ["Secure a genuine job offer", "Employer, location, duties, salary, hours, contract and accommodation verified."],
          ["Apply via the Consular Services Portal", "Register online, then attend the Colombo appointment for biometrics, originals and fees."],
          ["Await the decision", "Long-stay decisions generally take around three months; family reunion can take longer."],
          ["After arrival", "Register your address, activate your residence permit and arrange health insurance."],
        ],
      },
      {
        title: "Study route",
        icon: "cap",
        steps: [
          ["Academic assessment", "O/L, A/L or Bachelor's transcripts checked against German entry rules."],
          ["Course shortlist", "Accredited programmes chosen through DAAD and uni-assist."],
          ["Language preparation", "IELTS, TOEFL, TestDaF or Goethe exams as required."],
          ["Apply and receive admission", "Applications sent directly or through uni-assist before deadlines."],
          ["Blocked account & insurance", "Open your Sperrkonto (€11,904) and arrange health insurance."],
          ["Colombo visa & arrival", "Two sets of attested documents, then enrolment, address registration and §16b permit."],
        ],
      },
    ],
    documents: [
      {
        title: "For a work visa",
        items: [
          "Valid passport, national visa application, declarations and biometric photos",
          "CV and motivation letter",
          "Education and vocational certificates, transcripts and experience letters",
          "Recognition decision and, for regulated work, a professional licence",
          "German or English language certificate, as the route requires",
          "Employment contract with salary, hours, job description and employer details",
          "Employer declaration of employment, German address and health insurance evidence",
        ],
      },
      {
        title: "For a student visa",
        items: [
          "Passport valid for at least 6 months, plus copies of used pages",
          "Visa application form, signed declaration and three biometric photos",
          "University admission letter",
          "O/L and A/L certificates authenticated by the Sri Lankan ministry",
          "Language certificate, CV and motivation letter",
          "Blocked account confirmation, scholarship or sponsor declaration",
          "Health insurance and two identical sets of copies",
        ],
      },
    ],
    checks: {
      title: "Language levels to plan for",
      rows: [
        ["German A1 or English B2", "Minimum for the Opportunity Card points route"],
        ["German A2", "Recognition partnership (§16d)"],
        ["German B1", "Vocational and customer-facing jobs"],
        ["German B2", "Healthcare roles and many recognitions"],
        ["German B1 to B2", "Entry to Studienkolleg"],
        ["German B2 to C1", "German-taught degrees (TestDaF, DSH, Goethe, telc)"],
        ["IELTS or TOEFL", "English-taught degrees"],
      ],
      note: "English-only jobs exist, but do not assume English is enough for patient-facing, regulated or public-facing work.",
    },
    faq: [
      ["Are my A/L results enough to study in Germany?", "It depends on your subject stream, grades and any university credits, checked through anabin and university rules. Some students get direct admission; others first complete a two-semester Studienkolleg ending with the Feststellungsprüfung exam."],
      ["Can I work while I study?", "Yes. Non-EU students can work up to 140 full days or 280 half days a year. Part-time income helps with living costs but cannot replace the blocked account needed for the visa."],
      ["What happens after I graduate?", "You can apply for an 18-month permit to look for a job that matches your degree. A qualified job lets you move to a Skilled Worker permit or EU Blue Card, and German graduates may apply to settle after more than two years of qualified work."],
      ["Does a shortage occupation guarantee a visa?", "No. A shortage label is not a job offer. You still need the right qualification, recognition, a genuine qualified job and the correct salary for your route."],
      ["Can I go to Germany for unskilled work?", "Generally no. Auxiliary or unskilled tasks alone do not meet the qualified-employment test, so we do not recruit for general labour roles."],
      ["Do I have to use an agent?", "No. The German Embassy Colombo says visa agents are not affiliated with it and you do not need one to apply. We offer transparent consultancy support and never claim embassy links or guaranteed approval."],
    ],
  },

  ireland: {
    slug: "ireland",
    name: "Ireland",
    flag: "flag-ie",
    title: "Ireland: Employment Permits & Skilled Work Guide",
    metaDescription:
      "Ireland guide for Sri Lankan skilled workers: Critical Skills and General Employment Permits, 2026 salary thresholds, eligible occupations, fees and the step-by-step permit and visa process.",
    headline: ["Your career in", "Ireland."],
    lead:
      "Ireland uses a vacancy-led permit system: a genuine job offer comes first. Healthcare, engineering, construction, ICT and life sciences lead demand, and English is the working language.",
    photos: { main: "insight-3.jpg", small: "employer-team.jpg" },
    badge: { title: "Job offer first", text: "Then permit, then visa" },
    chips: [["heart", "Nurses & doctors"], ["brief", "Engineers & trades"], ["lang", "English-speaking"]],
    stats: [
      { value: "2.88M", label: "people in employment in Q3 2026 (CSO Labour Force Survey)" },
      { value: "+2.1%", label: "employment growth year on year (+58,700 jobs)" },
      { value: "5.0%", label: "unemployment rate in Q3 2026" },
      { value: "€40,904", label: "standard Critical Skills Employment Permit salary" },
    ],
    overview: {
      heading: "An EU country with an English-speaking workplace",
      text: [
        "Ireland is an EU member but outside Schengen. Employment permits are issued under the Employment Permits Act 2024, and the occupation lists were last updated from 13 May 2026.",
        "A shortage is not a visa entitlement. Before we accept any job order we check the occupation code and duties, the current occupation list, quota, employer eligibility, salary and professional registration.",
      ],
      facts: [
        ["Permits from", "Department of Enterprise, Trade and Employment (DETE)"],
        ["Visa office", "New Delhi covers applicants from Sri Lanka"],
        ["Language", "English; no universal IELTS rule for permits"],
        ["Before departure", "SLBFE registration for Sri Lankan workers"],
      ],
    },
    routes: [
      {
        name: "Critical Skills Employment Permit",
        figure: "€40,904",
        figureNote: "standard annual salary",
        forWho: "Strategically important skills on the Critical Skills list.",
        points: [
          "Job offer of at least two years",
          "Relevant degree for listed roles; €36,848 for qualifying recent graduates",
          "Above €68,911, experience may be enough",
          "No Labour Market Needs Test; Stamp 4 after 21 months",
        ],
        tag: "Work",
      },
      {
        name: "General Employment Permit",
        figure: "€36,605",
        figureNote: "standard annual salary",
        forWho: "Other eligible roles that are not on the ineligible list.",
        points: [
          "€32,691 for specified roles; €34,009 for qualifying recent Irish graduates",
          "Labour Market Needs Test usually required",
          "Initial permit generally up to two years; quotas may apply",
          "Stamp 4 eligibility after 57 months",
        ],
        tag: "Work",
      },
      {
        name: "Long-Stay D Employment Visa",
        figure: "After permit",
        figureNote: "apply once the permit is approved",
        forWho: "Every permit holder who needs an entry visa.",
        points: [
          "Online application through AVATS",
          "New Delhi visa office covers Sri Lanka",
          "€60 single or €100 multiple entry where charged",
          "Entry is still subject to the border decision",
        ],
        tag: "Visa",
      },
      {
        name: "Other Permits",
        figure: "Specific",
        figureNote: "purpose-based routes",
        forWho: "Special cases with a defined purpose.",
        points: [
          "Seasonal Employment Permit for approved seasonal employers",
          "Intra-company transfer",
          "Contract for services and internship permits",
        ],
        tag: "Other",
      },
    ],
    sectorsTitle: "Occupations Ireland recruits for",
    sectors: [
      { icon: "heart", title: "Healthcare", roles: "Doctors, nurses, midwives, pharmacists, physiotherapists, social workers, healthcare assistants" },
      { icon: "search", title: "ICT", roles: "IT project managers, business analysts, software developers, cybersecurity and cloud specialists" },
      { icon: "shield", title: "Engineering & Construction", roles: "Civil, mechanical and electrical engineers, quantity surveyors, electricians, welders, plumbers, fitters" },
      { icon: "filter", title: "Life Sciences", roles: "Process, validation and quality engineers, medical scientists" },
      { icon: "book", title: "Hospitality", roles: "Executive, head and sous chefs (5 years), chef de partie and commis (2 years)", note: "Quotas apply" },
      { icon: "plane", title: "Transport & Agri-food", roles: "HGV and bus mechanics, qualifying drivers, dairy, horticulture and meat processing", note: "Licence and quota checks" },
    ],
    sectorNote:
      "General retail, routine clerical work, waiters, kitchen assistants, housekeepers, many general operatives, packers and van drivers are normally ineligible. We check the Ineligible Occupations List before any recruitment.",
    regions: [
      { name: "Dublin & Mid-East", detail: "ICT, finance, construction, healthcare", focus: "ICT specialists, engineers, nurses, skilled trades" },
      { name: "South-West: Cork, Kerry", detail: "Life sciences, cybersecurity, tourism", focus: "Process engineers, laboratory staff, chefs, care workers" },
      { name: "Mid-West: Limerick, Clare, Tipperary", detail: "Manufacturing, aviation, medical devices", focus: "Maintenance specialists, engineers, technicians" },
      { name: "West: Galway, Mayo, Roscommon", detail: "Medical devices, healthcare, tourism", focus: "Quality and biomedical engineers, nurses, chefs" },
      { name: "South-East: Waterford, Wexford, Kilkenny", detail: "Pharma, food production, engineering", focus: "Process engineers, technicians, food workers" },
      { name: "Midlands & Border", detail: "Manufacturing, medtech, food, logistics", focus: "Automation, maintenance, care and technical roles" },
    ],
    regionNote: "Regions are prospecting clusters, not an official vacancy ranking. Past permits show recruitment history, not current vacancies.",
    money: {
      title: "Statutory fees",
      intro: "Permit fees are set by law. The employer, when it is the applicant, cannot recover the permit cost from the employee.",
      rows: [
        ["Critical Skills Employment Permit", "€1,000"],
        ["General Employment Permit (up to 6 months)", "€500"],
        ["General Employment Permit (up to 24 months)", "€1,000"],
        ["General permit renewal (up to 36 months)", "€1,500"],
        ["Visa, single or multiple entry (where charged)", "€60 / €100"],
        ["Immigration registration (generally)", "€300"],
      ],
      note: "Other costs can include regulator fees, translation, travel and a housing deposit. Permit and visa queues are separate and there is no guaranteed processing date.",
    },
    tracks: [
      {
        title: "From job offer to arrival",
        icon: "brief",
        steps: [
          ["Check your occupation", "Eligible occupation code, qualifications, registration and English evidence confirmed."],
          ["Verify the employer", "Live vacancy, salary, contract, quota and the 50:50 employee ratio checked."],
          ["Permit application", "Labour Market Needs Test if required, then the online application at least 12 weeks before the start date."],
          ["Apply for the D visa", "After approval, apply through AVATS and follow the New Delhi visa office instructions."],
          ["SLBFE & pre-departure", "SLBFE registration, required approvals and pre-departure checks."],
          ["Arrive and register", "Immigration registration (IRP), PPS number, tax and housing."],
        ],
      },
    ],
    documents: [
      {
        title: "What we prepare with you",
        items: [
          "Valid passport",
          "Detailed CV with exact duties and dates",
          "Degree, diploma or trade certificates and transcripts",
          "Reference and experience letters",
          "Professional registration or recognition, where the role is regulated",
          "English evidence if the employer or regulator asks for it",
          "Signed contract with duties, workplace, salary and hours",
        ],
      },
    ],
    checks: {
      title: "Who recognises your qualification",
      rows: [
        ["Nurses and midwives", "NMBI"],
        ["Doctors", "Medical Council"],
        ["Pharmacists", "PSI"],
        ["Allied health professions", "CORU"],
        ["Foreign academic qualifications", "QQI / NARIC Ireland"],
        ["Engineering", "Engineers Ireland (where relevant)"],
        ["Commercial drivers", "Road Safety Authority (licence and CPC)"],
      ],
      note: "Do not assume a Sri Lankan degree, diploma or NVQ automatically matches an Irish qualification. Start recognition early.",
    },
    faq: [
      ["Do I need IELTS for an Irish employment permit?", "There is no universal IELTS requirement for permits. Employers and professional regulators, such as NMBI for nurses, may set their own English standards."],
      ["Which permit is better, Critical Skills or General?", "Critical Skills is for listed high-skill roles: it needs a higher salary (€40,904 standard) but no labour market test, and Stamp 4 comes after 21 months. The General permit covers other eligible roles, usually needs a labour market test, and Stamp 4 comes after 57 months."],
      ["How long before the start date is the permit filed?", "At least 12 weeks before the intended start date. Visa processing is a separate queue after the permit is approved."],
      ["Can my family join me?", "Critical Skills holders may apply for eligible family reunification without the usual 12-month wait that applies to General permit holders, subject to the rules."],
      ["Is Ireland part of Schengen?", "No. Ireland is in the EU but outside Schengen, so you need an Irish visa and immigration permission, not a Schengen visa."],
      ["Do I need to register with SLBFE?", "Yes. Sri Lankan workers leaving for foreign employment must register with SLBFE before departure. We use SLBFE-authorised channels."],
    ],
  },

  netherlands: {
    slug: "netherlands",
    name: "Netherlands",
    flag: "flag-nl",
    title: "Netherlands: Highly Skilled Migrant, Study & Work Guide",
    metaDescription:
      "Netherlands guide for Sri Lankan professionals, skilled workers and students: Highly Skilled Migrant and EU Blue Card routes, 2026 salary thresholds, student permits, regions and the step-by-step process.",
    headline: ["Grow your career in", "the Netherlands."],
    lead:
      "Dutch employers still struggle to fill roles in ICT, engineering, healthcare and technical trades. Here the Dutch employer, or your university, applies for your residence permit.",
    photos: { main: "insight-4.jpg", small: "insight-1.jpg" },
    badge: { title: "Employer applies", text: "IND-recognised sponsors" },
    chips: [["search", "ICT & engineering"], ["cap", "English-taught degrees"], ["shield", "Recognised sponsors"]],
    stats: [
      { value: "€5,942", label: "Highly Skilled Migrant gross monthly salary, age 30+ (2026)" },
      { value: "€4,357", label: "Highly Skilled Migrant gross monthly salary, under 30 (2026)" },
      { value: "€3,122", label: "reduced salary criterion for eligible applicants (2026)" },
      { value: "16 hrs", label: "a week students can work, or full-time in June to August" },
    ],
    overview: {
      heading: "A high-skill market with clear employer responsibility",
      text: [
        "Sri Lankan citizens are non-EU nationals and need the right work and residence authorisation before starting work. The Dutch employer, not the recruiter, normally takes responsibility for the employment-based permit application.",
        "The Netherlands has no single shortage list that grants a visa. UWV labour-market lists are evidence of demand only: eligibility depends on the permit route, employer, salary, vacancy and applicant.",
      ],
      facts: [
        ["Residence permits", "IND (Immigration and Naturalisation Service)"],
        ["Work permits", "UWV (Employee Insurance Agency)"],
        ["Language", "English in ICT and many degrees; Dutch for healthcare"],
        ["Check first", "IND public register of recognised sponsors"],
      ],
    },
    routes: [
      {
        name: "Highly Skilled Migrant",
        figure: "€5,942",
        figureNote: "gross a month, age 30+",
        forWho: "Qualified professionals with a specialist job offer.",
        points: [
          "€4,357 under 30; €3,122 reduced criterion for eligible applicants",
          "Employer must be an IND-recognised sponsor",
          "Genuine employment contract at market rate",
          "The employer submits the application",
        ],
        tag: "Work",
      },
      {
        name: "EU Blue Card",
        figure: "Degree + salary",
        figureNote: "IND income threshold",
        forWho: "Highly qualified professionals.",
        points: [
          "Higher education or permitted professional experience",
          "Salary threshold and employment contract",
          "Employer does not need to be a recognised sponsor",
        ],
        tag: "Work",
      },
      {
        name: "GVVA Single Permit",
        figure: "Labour test",
        figureNote: "combined residence and work permit",
        forWho: "Regular paid jobs longer than 3 months.",
        points: [
          "Employer usually shows no suitable worker was found in the Netherlands, EEA or Switzerland",
          "Harder than highly skilled routes for general roles",
          "Contract and other conditions must be met",
        ],
        tag: "Work",
      },
      {
        name: "Student Residence Permit",
        figure: "16 hrs / week",
        figureNote: "work allowed during studies",
        forWho: "Students admitted to an IND-recognised institution.",
        points: [
          "The institution acts as sponsor and applies for the permit",
          "Proof of sufficient funds and academic admission",
          "Full-time work allowed in June, July and August",
          "Employer generally needs a TWV work permit",
        ],
        tag: "Study",
      },
      {
        name: "TWV Work Permit",
        figure: "Under 3 months",
        figureNote: "employer applies through UWV",
        forWho: "Short-term work and certain exceptions.",
        points: ["Applied for by the employer through UWV", "Also used for student part-time work"],
        tag: "Work",
      },
      {
        name: "Seasonal & ICT Transfer",
        figure: "Specific",
        figureNote: "purpose-based routes",
        forWho: "Seasonal farm work or transfers within a multinational.",
        points: ["Seasonal agricultural and horticultural work with a dedicated permit", "Intra-corporate transfer for managers, specialists and trainees"],
        tag: "Other",
      },
    ],
    sectorsTitle: "Fields with strong Dutch demand",
    sectors: [
      { icon: "search", title: "ICT", roles: "Software engineers, cybersecurity, cloud and data engineers, IT infrastructure and systems specialists" },
      { icon: "shield", title: "Engineering & Technical", roles: "Electrical and mechanical engineers, industrial electricians, welders, plumbers, HVAC and maintenance technicians" },
      { icon: "heart", title: "Healthcare", roles: "Registered nurses, specialist care staff, physiotherapists, allied health professionals", note: "Recognition & Dutch needed" },
      { icon: "plane", title: "Transport & Logistics", roles: "Truck drivers, logistics and supply chain operations", note: "Licence & Code 95 checks" },
      { icon: "chart", title: "Finance & Business", roles: "Accounting, financial analysis, business and data analysts, project managers" },
      { icon: "cap", title: "Study Areas", roles: "IT, computer science, engineering, business, data analytics, supply chain, finance, AI" },
    ],
    sectorNote:
      "A vacancy does not mean an international applicant qualifies for a permit. Employer sponsorship, salary thresholds, recognition and labour-market rules all apply.",
    regions: [
      { name: "North Brabant", detail: "Eindhoven, Tilburg, Breda", focus: "High-tech, manufacturing, engineering" },
      { name: "South Holland", detail: "Rotterdam, The Hague, Delft", focus: "Logistics, engineering, healthcare" },
      { name: "North Holland", detail: "Amsterdam, Haarlem", focus: "IT, finance, aviation, business" },
      { name: "Utrecht", detail: "Utrecht, Amersfoort", focus: "Healthcare, IT, finance" },
      { name: "Gelderland", detail: "Arnhem, Nijmegen", focus: "Food production, technology, healthcare" },
      { name: "Limburg", detail: "Maastricht, Venlo", focus: "Logistics, manufacturing, chemicals" },
    ],
    regionNote: "Other clusters include FoodValley (agri-food), Zeeland (industry and logistics), Drechtsteden (shipbuilding) and Groningen and Friesland (agriculture and manufacturing).",
    money: {
      title: "Salary thresholds for 2026",
      intro: "Highly Skilled Migrant salaries are gross monthly amounts, excluding holiday allowance.",
      rows: [
        ["Highly Skilled Migrant, age 30 or above", "€5,942 a month"],
        ["Highly Skilled Migrant, below 30", "€4,357 a month"],
        ["Reduced salary criterion (eligible applicants)", "€3,122 a month"],
        ["EU Blue Card", "Separate IND income threshold"],
        ["Student work", "16 hrs a week, or full-time in June to August"],
      ],
      note: "IND thresholds are revised periodically. We always use the IND required amounts table for the date the employer files.",
    },
    tracks: [
      {
        title: "Skilled work route",
        icon: "brief",
        steps: [
          ["Free assessment", "Qualifications, experience, salary fit and route checked against IND rules."],
          ["Verified employer", "Legal identity, vacancy, salary, contract and IND sponsor status confirmed."],
          ["Screening", "Identity, references, credentials, trade tests, language and recognition checked."],
          ["Transparent offer", "Clear written terms, employer details and any deductions explained."],
          ["Employer files the permit", "The employer applies to the IND or UWV; MVV entry visa checked if required."],
          ["Arrival", "Municipal registration and BSN, health insurance, residence document and safe housing."],
        ],
      },
      {
        title: "Study route",
        icon: "cap",
        steps: [
          ["University & course selection", "Programmes at institutions recognised by the IND."],
          ["Admission application", "Applications, academic document verification and English requirements."],
          ["Financial planning", "Tuition and living-cost budget and proof of funds."],
          ["Residence permit", "Your institution, as sponsor, applies for the student permit and MVV where needed."],
          ["Accommodation", "Realistic housing guidance, since Dutch housing is in short supply."],
          ["Pre-departure", "Travel briefing and arrival checklist."],
        ],
      },
    ],
    documents: [
      {
        title: "What we check before you apply",
        items: [
          "Passport validity",
          "Degree, diploma and trade certificates",
          "Work history, references and experience letters",
          "Certified translations or legalisation where required",
          "Recognition or registration and a language plan for regulated roles",
          "Proof of funds for students",
          "Whether your route needs an MVV entry visa",
        ],
      },
    ],
    checks: {
      title: "Who does what",
      rows: [
        ["IND", "Residence permits, Highly Skilled Migrant and student permits"],
        ["UWV", "Work permits (TWV) and labour-market information"],
        ["Recognised sponsor", "Employer or university registered with the IND"],
        ["Your employer", "Files the work-based permit application"],
        ["Your university", "Files the student residence permit"],
        ["Alpha Placement", "Guidance, screening and document coordination"],
      ],
      note: "Being a recognised sponsor does not mean an employer has vacancies or will recruit from overseas. We confirm every vacancy directly.",
    },
    faq: [
      ["Who applies for my Dutch permit?", "For work, the Dutch employer normally applies to the IND. For study, your recognised university or college applies. We prepare and check your documents, but we never file or guarantee the decision."],
      ["Does holiday allowance count towards the salary threshold?", "No. The 2026 Highly Skilled Migrant figures (€5,942 for age 30+ and €4,357 under 30) exclude holiday allowance."],
      ["Do I need to speak Dutch?", "Many ICT and engineering roles, and many degrees, use English. Healthcare and other regulated roles usually need Dutch and professional registration."],
      ["Can I work while studying in the Netherlands?", "Generally up to 16 hours a week during the academic year, or full-time in June, July and August. Your employer usually needs a TWV work permit."],
      ["Is there a Dutch shortage list that gives me a visa?", "No. Shortage lists show demand only. Your eligibility depends on the permit route, the employer, the salary and your qualifications."],
      ["Can I go for general labour jobs?", "General labour routes usually need a labour market test, which makes them difficult. We focus on qualified ICT, engineering, technical and healthcare roles."],
    ],
  },
};

export const COUNTRY_SLUGS = Object.keys(COUNTRIES) as CountrySlug[];
