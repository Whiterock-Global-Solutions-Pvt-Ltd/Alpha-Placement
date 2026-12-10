# Alpha Placement website (Next.js)

One app with four separate areas:

| Area | Address | Who |
|---|---|---|
| **Public website** | `/`, `/about`, `/services`, `/destinations`, `/jobs`, `/contact`, `/portal` | Everyone |
| **Employee portal** | `/employee` (log in `/employee/login`, sign up `/employee/register`) | Job seekers |
| **Employer portal** | `/employer` (log in `/employer/login`, sign up `/employer/register`) | Companies hiring |
| **Admin panel** | `/admin` (log in `/admin/login`) | Alpha Placement staff |

The public Jobs page shows industries only. Vacancies are visible to logged-in employees.
Vacancies posted by employers wait as "Awaiting review" until an admin publishes them.

## Run it

```bash
npm install
cp .env.example .env.local   # then set ADMIN_EMAIL and ADMIN_PASSWORD
npm run dev                  # http://localhost:3000
```

Production: `npm run build` then `npm start`. Needs Node 22.13 or newer (uses the built-in `node:sqlite`).

The first admin account is created from `ADMIN_EMAIL` / `ADMIN_PASSWORD` the first time the site starts.
Change the password afterwards under Admin → My account.

## Data

Everything is stored in one SQLite file, `.data/alpha.db` (or `DATABASE_PATH`). Back it up regularly.
It needs a server with a persistent disk (VPS or similar); serverless hosts lose the file between deploys.
On first start the database is filled with the example jobs in `data/seed-jobs.ts`: replace them in the admin panel.

## Where things are

```
app/
  (public)/            public website pages (shared header and footer in layout.tsx)
  employee/            employee log-in, sign-up and portal pages
  employer/            employer log-in, sign-up and portal pages
  admin/               admin log-in and panel pages
actions/               server actions (form handlers): auth, public, employee, employer, admin
components/
  public/              sections of the public website
  employee/            employee forms and job cards
  employer/            employer forms and vacancy table
  admin/               admin forms and tables
  shared/              icons, portal frame (sidebar), form building blocks, log-in page layout
lib/
  db.ts                database connection, tables and starter data
  auth.ts              sessions, log-in checks (requireUser)
  validation.ts        checks for employee, employer and job forms
  data/                database queries, one file per table
data/
  industries.ts        the six industries (used everywhere)
  countries.ts         country guides
  seed-jobs.ts         example jobs loaded on first start
app/globals.css        all styles
```

Every protected page and every server action calls `requireUser(role)` itself, so an employee can never
open employer or admin pages, and vice versa.

Contact details on the Contact form are still placeholders: replace them in `components/public/Contact.tsx`.
