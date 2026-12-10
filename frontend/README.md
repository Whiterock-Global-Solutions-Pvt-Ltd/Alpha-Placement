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

The site reads and writes all data through the **Django API** in `../backend` (PostgreSQL + AWS S3).
Start the backend first (see `backend/README.md`), then:

```bash
npm install
cp .env.example .env.local   # API_URL=http://localhost:8000/api/v1 (the default)
npm run dev                  # http://localhost:3000
```

Production: `npm run build` then `npm start`, with `API_URL` pointing at the API.

Admin accounts are created on the backend: `python manage.py createsuperuser`.
Change the password afterwards under Admin → My account.

## Data and sessions

Only the Next.js server talks to the API (`lib/api.ts`); the browser never sees the API address.
At log-in Django returns a session token (valid 7 days, stored hashed); it is kept in the httpOnly
`ap_session` cookie and sent with every API call. Suspending a user ends their sessions at once.

`lib/data/*` has one file per area (jobs, employees, employers, applications, enquiries, messages, stats);
each function calls one API endpoint. The public home and Jobs pages cache the job counts for one minute.

## Messages

The team writes to employees and employers from **Admin → Messages** (or from a person's page, or
"Send this job to people" on a job). Each person gets a private thread and answers in their portal
under **Messages**; employees and employers never message each other. Unread counts show in the menus.

## Where things are

```
app/
  (public)/            public website pages (shared header and footer in layout.tsx)
  employee/            employee log-in, sign-up and portal pages
  employer/            employer log-in, sign-up and portal pages
  admin/               admin log-in and panel pages
actions/               server actions (form handlers): auth, public, employee, employer, admin, messages
components/
  public/              sections of the public website
  employee/            employee forms and job cards
  employer/            employer forms and vacancy table
  admin/               admin forms and tables
  shared/              icons, portal frame (sidebar), form building blocks, log-in page layout, messages
lib/
  api.ts               calls to the Django API (server only)
  auth.ts              sessions, log-in checks (requireUser)
  validation.ts        checks for employee, employer and job forms
  data/                API calls, one file per area
data/
  industries.ts        the six industries (used everywhere)
  countries.ts         country guides
app/globals.css        all styles
```

Every protected page and every server action calls `requireUser(role)` itself, so an employee can never
open employer or admin pages, and vice versa.

Contact details on the Contact form are still placeholders: replace them in `components/public/Contact.tsx`.
