import "server-only";
import { COMPANY_SIZES, CONTRACTS } from "./constants";
import { int, oneOf, text } from "./form";
import { INDUSTRY_NAMES } from "@/data/industries";
import { isCurrencyCode, resolveCurrency, SALARY_PERIODS } from "@/data/currencies";
import type { EmployeeInput } from "./data/employees";
import type { EmployerInput } from "./data/employers";
import type { JobInput } from "./data/jobs";

/** The field's value if it is one of the options, otherwise "" (not chosen). */
function oneOfOrBlank(fd: FormData, name: string, options: readonly string[]) {
  const v = String(fd.get(name) ?? "").trim();
  return options.includes(v) ? v : "";
}

/* Read and check the employee, employer and job forms. */

// Each returns the checked data, or a string with the error message to show.
type Result<T> = T | string;

export function readEmployee(fd: FormData): Result<EmployeeInput> {
  const p: EmployeeInput = {
    name: text(fd, "name", 120),
    phone: text(fd, "phone", 40),
    current_country: text(fd, "current_country", 80),
    occupation: text(fd, "occupation", 120),
    industry: oneOf(fd, "industry", INDUSTRY_NAMES),
    experience_years: int(fd, "experience_years", 0, 60),
    qualification: text(fd, "qualification", 200),
    languages: text(fd, "languages", 200),
    preferred_country: text(fd, "preferred_country", 80),
    about: text(fd, "about", 3000),
  };
  if (p.name.length < 2) return "Please enter your full name.";
  if (p.phone.length < 6) return "Please enter a phone or WhatsApp number.";
  if (!p.occupation) return "Please enter your occupation.";
  return p;
}

export function readEmployer(fd: FormData): Result<EmployerInput> {
  const website = text(fd, "website", 200);
  const p: EmployerInput = {
    name: text(fd, "name", 120),
    phone: text(fd, "phone", 40),
    company: text(fd, "company", 160),
    country: text(fd, "country", 80),
    industry: oneOf(fd, "industry", INDUSTRY_NAMES),
    website: website && !/^https?:\/\//i.test(website) ? `https://${website}` : website,
    company_size: oneOf(fd, "company_size", COMPANY_SIZES),
    about: text(fd, "about", 3000),
  };
  if (p.company.length < 2) return "Please enter the company name.";
  if (p.name.length < 2) return "Please enter a contact person.";
  if (p.phone.length < 6) return "Please enter a phone number.";
  if (!p.country) return "Please enter the country you are hiring in.";
  return p;
}

export function readJob(fd: FormData): Result<JobInput> {
  const j: JobInput = {
    title: text(fd, "title", 160),
    country: text(fd, "country", 80),
    location: text(fd, "location", 160),
    industry: oneOf(fd, "industry", INDUSTRY_NAMES),
    route: text(fd, "route", 120),
    contract: oneOf(fd, "contract", CONTRACTS),
    salary_currency: resolveCurrency(String(fd.get("salary_currency") ?? "")),
    salary: text(fd, "salary", 120),
    salary_period: oneOfOrBlank(fd, "salary_period", SALARY_PERIODS),
    description: text(fd, "description", 5000),
    requirements: text(fd, "requirements", 3000),
    headcount: int(fd, "headcount", 1, 1000, 1),
    min_experience: text(fd, "min_experience", 4) === "" ? null : int(fd, "min_experience", 0, 40),
  };
  if (j.title.length < 2) return "Please enter a job title.";
  if (!j.country) return "Please enter the country.";
  if (j.salary && !j.salary_currency) return "Please choose the salary currency.";
  if (j.salary_currency && !isCurrencyCode(j.salary_currency)) return "Please choose a currency from the list, or type its 3-letter code (e.g. EUR).";
  if (j.salary && !j.salary_period) return "Please choose how often the salary is paid (per year, month, week or hour).";
  if (j.description.length < 20) return "Please add a description of at least 20 characters.";
  return j;
}
