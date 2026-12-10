"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { enquire } from "./events";
import { JOBS, type Job } from "@/data/jobs";

/* Job listings. Edit the job list in data/jobs.ts
   - Jobs (default): the full list with filters, on the Jobs page (app/jobs/page.tsx)
   - JobsPreview: the first few jobs and a link to the Jobs page, on the home page
   "Enquire Now" fills in the contact form on the same page (both pages have one). */

const FILTERS = [
  { key: "country", label: "Country", open: true },
  { key: "sector", label: "Sector", open: true },
  { key: "route", label: "Visa route", open: false },
] as const;
type FilterKey = (typeof FILTERS)[number]["key"];
type Sort = "relevance" | "country" | "title";

const PAGE_SIZE = 6; // jobs shown on the Jobs page before "Show all"
const PREVIEW_SIZE = 3; // jobs shown on the home page
const STORAGE_KEY = "ap-saved-jobs";
const EMPTY: Record<FilterKey, string[]> = { country: [], sector: [], route: [] };

const jobId = (job: Job) => `${job.title}|${job.location}`;

/** Saved jobs are kept in the browser, so they match on both pages. */
function useSavedJobs() {
  const [saved, setSaved] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      setSaved(new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")));
    } catch {
      /* ignore bad data */
    }
  }, []);

  function toggle(id: string) {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      return next;
    });
  }

  return { saved, toggle };
}

function JobCard({ job, isSaved, onToggleSave }: { job: Job; isSaved: boolean; onToggleSave: () => void }) {
  return (
    <article className="job-card">
      <span className="job-badge">Example</span>
      <h3>{job.title}</h3>
      <div className="job-meta">
        <span><Icon name="pin" />{job.location}</span>
        <span><Icon name="clock" />{job.contract}</span>
        <span><Icon name="money" />{job.salary}</span>
        <span><Icon name="visa" />{job.route}</span>
      </div>
      <p>{job.desc}</p>
      <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
      <div className="job-actions">
        <button type="button" className={`pill-btn pill-dark${isSaved ? " saved" : ""}`} aria-pressed={isSaved} onClick={onToggleSave}>
          <Icon name="heart" />{isSaved ? "Saved" : "Save Job"}
        </button>
        <button type="button" className="pill-btn pill-blue" onClick={() => enquire(`${job.title} (${job.location})`)}>
          Enquire Now <Icon name="arrow" />
        </button>
      </div>
    </article>
  );
}

export default function Jobs() {
  const [selected, setSelected] = useState(EMPTY);
  const [sort, setSort] = useState<Sort>("relevance");
  const [showAll, setShowAll] = useState(false);
  const { saved, toggle } = useSavedJobs();

  const options = useMemo(
    () =>
      Object.fromEntries(
        FILTERS.map(({ key }) => {
          const values = [...new Set(JOBS.map((j) => j[key]))].sort();
          return [key, values.map((v) => ({ value: v, count: JOBS.filter((j) => j[key] === v).length }))];
        })
      ) as Record<FilterKey, { value: string; count: number }[]>,
    []
  );

  const list = useMemo(() => {
    let l = JOBS.filter((job) => FILTERS.every(({ key }) => !selected[key].length || selected[key].includes(job[key])));
    if (sort === "country") l = [...l].sort((a, b) => a.country.localeCompare(b.country));
    if (sort === "title") l = [...l].sort((a, b) => a.title.localeCompare(b.title));
    return l;
  }, [selected, sort]);

  const visible = showAll ? list : list.slice(0, PAGE_SIZE);

  function toggleFilter(key: FilterKey, value: string) {
    setSelected((s) => ({
      ...s,
      [key]: s[key].includes(value) ? s[key].filter((v) => v !== value) : [...s[key], value],
    }));
  }

  return (
    <section className="section section-tint" id="jobs">
      <div className="container">
        <div className="jobs-head">
          <div>
            <p className="eyebrow">Opportunities</p>
            <h2 className="jobs-count"><span>{list.length}</span> Overseas Opportunities</h2>
          </div>
          <label className="sort-box">
            <small>Sort by</small>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="relevance">Relevance</option>
              <option value="country">Country (A–Z)</option>
              <option value="title">Job title (A–Z)</option>
            </select>
            <Icon name="down" />
          </label>
        </div>

        <p className="sample-note">Example listings that show the layout. Replace them with verified vacancies before publishing.</p>

        <div className="jobs-layout">
          <aside className="filter-panel" aria-label="Filter jobs">
            <div className="filter-top">
              <span><Icon name="filter" />Filter</span>
              <button type="button" onClick={() => { setSelected(EMPTY); setSort("relevance"); }}>Reset</button>
            </div>
            {FILTERS.map(({ key, label, open }) => (
              <details key={key} open={open}>
                <summary>{label} <Icon name="down" /></summary>
                <div className="filter-opts">
                  {options[key].map(({ value, count }) => (
                    <label key={value}>
                      <input type="checkbox" value={value} checked={selected[key].includes(value)} onChange={() => toggleFilter(key, value)} />{" "}
                      {value}
                      <span className="cnt">{count}</span>
                    </label>
                  ))}
                </div>
              </details>
            ))}
          </aside>

          <div className="job-list" aria-live="polite">
            {!list.length && (
              <div className="no-jobs">
                No opportunities match these filters. Try removing one, or <a href="#contact">ask us directly</a>.
              </div>
            )}
            {visible.map((job) => {
              const id = jobId(job);
              return <JobCard key={id} job={job} isSaved={saved.has(id)} onToggleSave={() => toggle(id)} />;
            })}
            {list.length > visible.length && (
              <button type="button" className="pill-btn show-more" onClick={() => setShowAll(true)}>
                Show all {list.length} opportunities
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function JobsPreview() {
  const { saved, toggle } = useSavedJobs();

  return (
    <section className="section section-tint jobs-preview" id="jobs">
      <div className="container">
        <div className="jobs-head">
          <div>
            <p className="eyebrow">Opportunities</p>
            <h2>Latest overseas jobs</h2>
          </div>
          <Link href="/jobs" className="btn btn-ghost">View all {JOBS.length} jobs</Link>
        </div>

        <p className="sample-note">Example listings that show the layout. Replace them with verified vacancies before publishing.</p>

        <div className="job-list">
          {JOBS.slice(0, PREVIEW_SIZE).map((job) => {
            const id = jobId(job);
            return <JobCard key={id} job={job} isSaved={saved.has(id)} onToggleSave={() => toggle(id)} />;
          })}
        </div>

        <div className="jobs-preview-more">
          <Link href="/jobs" className="pill-btn show-more">
            Browse all jobs and filters <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
