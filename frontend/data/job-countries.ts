/* =====================================================================
   JOB COUNTRIES
   Countries a job can be in, grouped by region for the job editor's
   drop-down. Our main destinations (Germany, Ireland, Netherlands) come
   first in Europe; the rest are A–Z. The backend stores the country as
   plain text, so adding a country here needs no other change.
   ===================================================================== */
export const JOB_COUNTRY_GROUPS: { region: string; countries: string[] }[] = [
  {
    region: "Europe",
    countries: [
      "Germany", "Ireland", "Netherlands",
      "Austria", "Belgium", "Bulgaria", "Croatia", "Cyprus", "Czech Republic", "Denmark", "Estonia", "Finland",
      "France", "Greece", "Hungary", "Iceland", "Italy", "Latvia", "Lithuania", "Luxembourg", "Malta", "Norway",
      "Poland", "Portugal", "Romania", "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland", "United Kingdom",
    ],
  },
  {
    region: "Middle East",
    countries: [
      "Bahrain", "Iraq", "Israel", "Jordan", "Kuwait", "Lebanon", "Oman", "Qatar", "Saudi Arabia", "Turkey",
      "United Arab Emirates",
    ],
  },
  {
    region: "Asia",
    countries: [
      "Brunei", "China", "Hong Kong", "India", "Indonesia", "Japan", "Kazakhstan", "Malaysia", "Maldives",
      "Philippines", "Singapore", "South Korea", "Sri Lanka", "Taiwan", "Thailand", "Vietnam",
    ],
  },
];

export const JOB_COUNTRIES = JOB_COUNTRY_GROUPS.flatMap((g) => g.countries);
