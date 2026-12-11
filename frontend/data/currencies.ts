/* =====================================================================
   CURRENCIES
   Chosen in the job form before the salary. The job stores the code
   (salary_currency), the amount (salary) and the period (salary_period) separately; salaryText()
   joins them for display. Covers the countries in data/job-countries.ts.
   ===================================================================== */
export const CURRENCY_GROUPS: { region: string; currencies: { code: string; name: string }[] }[] = [
  {
    region: "Most used",
    currencies: [
      { code: "EUR", name: "Euro" },
      { code: "GBP", name: "British pound" },
      { code: "USD", name: "US dollar" },
    ],
  },
  {
    region: "Europe",
    currencies: [
      { code: "CHF", name: "Swiss franc" },
      { code: "SEK", name: "Swedish krona" },
      { code: "NOK", name: "Norwegian krone" },
      { code: "DKK", name: "Danish krone" },
      { code: "ISK", name: "Icelandic króna" },
      { code: "PLN", name: "Polish złoty" },
      { code: "CZK", name: "Czech koruna" },
      { code: "HUF", name: "Hungarian forint" },
      { code: "RON", name: "Romanian leu" },
      { code: "BGN", name: "Bulgarian lev" },
    ],
  },
  {
    region: "Middle East",
    currencies: [
      { code: "AED", name: "UAE dirham" },
      { code: "SAR", name: "Saudi riyal" },
      { code: "QAR", name: "Qatari riyal" },
      { code: "KWD", name: "Kuwaiti dinar" },
      { code: "BHD", name: "Bahraini dinar" },
      { code: "OMR", name: "Omani rial" },
      { code: "JOD", name: "Jordanian dinar" },
      { code: "ILS", name: "Israeli shekel" },
      { code: "TRY", name: "Turkish lira" },
      { code: "IQD", name: "Iraqi dinar" },
      { code: "LBP", name: "Lebanese pound" },
    ],
  },
  {
    region: "Asia",
    currencies: [
      { code: "JPY", name: "Japanese yen" },
      { code: "KRW", name: "South Korean won" },
      { code: "SGD", name: "Singapore dollar" },
      { code: "MYR", name: "Malaysian ringgit" },
      { code: "CNY", name: "Chinese yuan" },
      { code: "HKD", name: "Hong Kong dollar" },
      { code: "TWD", name: "Taiwan dollar" },
      { code: "THB", name: "Thai baht" },
      { code: "VND", name: "Vietnamese dong" },
      { code: "IDR", name: "Indonesian rupiah" },
      { code: "PHP", name: "Philippine peso" },
      { code: "BND", name: "Brunei dollar" },
      { code: "INR", name: "Indian rupee" },
      { code: "LKR", name: "Sri Lankan rupee" },
      { code: "MVR", name: "Maldivian rufiyaa" },
      { code: "KZT", name: "Kazakhstani tenge" },
    ],
  },
];

export const CURRENCIES = CURRENCY_GROUPS.flatMap((g) => g.currencies);


/** How often the salary is paid. Stored as salary_period. */
export const SALARY_PERIODS = ["per year", "per month", "per week", "per hour"] as const;

/** "EUR 42,000 – 58,000 per year". Jobs saved before the currency and period fields existed have them
    in the salary text, so a blank one is left out. */
export function salaryText(job: { salary: string; salary_currency?: string; salary_period?: string }) {
  if (!job.salary) return "";
  return [job.salary_currency, job.salary, job.salary_period].filter(Boolean).join(" ");
}

/** A typed currency as its code: "euro" → "EUR", "aed" → "AED"; any other 3 letters are upper-cased
    (codes not in the list are allowed). Anything else is returned trimmed, and is then not a valid code. */
export function resolveCurrency(typed: string) {
  const t = typed.trim();
  const found = CURRENCIES.find((c) => c.code.toLowerCase() === t.toLowerCase() || c.name.toLowerCase() === t.toLowerCase());
  if (found) return found.code;
  return /^[a-z]{3}$/i.test(t) ? t.toUpperCase() : t;
}

export const isCurrencyCode = (v: string) => /^[A-Z]{3}$/.test(v);
