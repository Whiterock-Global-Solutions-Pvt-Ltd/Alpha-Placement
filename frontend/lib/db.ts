import "server-only";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { SEED_JOBS } from "@/data/seed-jobs";
import { hashPassword } from "./password";

/* =====================================================================
   DATABASE
   One SQLite file, using Node's built-in node:sqlite (no extra packages).
   Default location: frontend/.data/alpha.db. Set DATABASE_PATH to move it.
   The file must live on a persistent disk (a server or VPS). Serverless
   hosts with a temporary file system lose it: use a hosted database there.
   ===================================================================== */

const SCHEMA = `
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY,
  role          TEXT NOT NULL CHECK (role IN ('admin', 'employee', 'employer')),
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  phone         TEXT NOT NULL DEFAULT '',
  password_hash TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended')),
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  last_login_at TEXT
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS employees (
  user_id           INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  current_country   TEXT NOT NULL DEFAULT '',
  occupation        TEXT NOT NULL DEFAULT '',
  industry          TEXT NOT NULL DEFAULT '',
  experience_years  INTEGER NOT NULL DEFAULT 0,
  qualification     TEXT NOT NULL DEFAULT '',
  languages         TEXT NOT NULL DEFAULT '',
  preferred_country TEXT NOT NULL DEFAULT '',
  about             TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS employers (
  user_id      INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  company      TEXT NOT NULL,
  country      TEXT NOT NULL DEFAULT '',
  industry     TEXT NOT NULL DEFAULT '',
  website      TEXT NOT NULL DEFAULT '',
  company_size TEXT NOT NULL DEFAULT '',
  about        TEXT NOT NULL DEFAULT '',
  verified     INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS jobs (
  id           INTEGER PRIMARY KEY,
  title        TEXT NOT NULL,
  country      TEXT NOT NULL,
  location     TEXT NOT NULL DEFAULT '',
  industry     TEXT NOT NULL,
  route        TEXT NOT NULL DEFAULT '',
  contract     TEXT NOT NULL DEFAULT '',
  salary       TEXT NOT NULL DEFAULT '',
  description  TEXT NOT NULL DEFAULT '',
  requirements TEXT NOT NULL DEFAULT '',
  headcount    INTEGER NOT NULL DEFAULT 1,
  status       TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'published', 'closed', 'rejected')),
  employer_id  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS jobs_status ON jobs(status, industry);

CREATE TABLE IF NOT EXISTS applications (
  id          INTEGER PRIMARY KEY,
  job_id      INTEGER NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  employee_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status      TEXT NOT NULL DEFAULT 'submitted',
  cover_note  TEXT NOT NULL DEFAULT '',
  admin_note  TEXT NOT NULL DEFAULT '',
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (job_id, employee_id)
);

CREATE TABLE IF NOT EXISTS enquiries (
  id         INTEGER PRIMARY KEY,
  audience   TEXT NOT NULL,
  name       TEXT NOT NULL,
  company    TEXT NOT NULL DEFAULT '',
  email      TEXT NOT NULL DEFAULT '',
  phone      TEXT NOT NULL DEFAULT '',
  country    TEXT NOT NULL DEFAULT '',
  topic      TEXT NOT NULL DEFAULT '',
  message    TEXT NOT NULL DEFAULT '',
  status     TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`;

function open() {
  const file = process.env.DATABASE_PATH || path.join(process.cwd(), ".data", "alpha.db");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec("PRAGMA busy_timeout = 5000;");
  db.exec(SCHEMA);
  migrate(db);
  seed(db);
  return db;
}

/* Changes to tables that already exist in a database created by an earlier version. */
function migrate(db: DatabaseSync) {
  const hasColumn = (table: string, column: string) =>
    (db.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[]).some((c) => c.name === column);

  // Google sign-in: the Google account id linked to a user (employees only).
  if (!hasColumn("users", "google_id")) {
    try {
      db.exec("ALTER TABLE users ADD COLUMN google_id TEXT");
    } catch (e) {
      if (!String(e).includes("duplicate column")) throw e; // another process added it first
    }
  }
  db.exec("CREATE UNIQUE INDEX IF NOT EXISTS users_google_id ON users(google_id) WHERE google_id IS NOT NULL");
}

/* Starter data. Several processes can open the file at the same moment (e.g. build workers),
   so this runs in a write-locked transaction and checks again inside it. */
function seed(db: DatabaseSync) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const { n } = db.prepare("SELECT COUNT(*) AS n FROM jobs").get() as { n: number };
    if (n === 0) {
      const insert = db.prepare(
        `INSERT INTO jobs (title, country, location, industry, route, contract, salary, description, requirements, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'published')`
      );
      for (const j of SEED_JOBS) {
        insert.run(j.title, j.country, j.location, j.industry, j.route, j.contract, j.salary, j.description, j.requirements.join("\n"));
      }
    }

    // The first admin account comes from ADMIN_EMAIL and ADMIN_PASSWORD (see .env.example).
    const admin = db.prepare("SELECT id FROM users WHERE role = 'admin' LIMIT 1").get();
    const email = process.env.ADMIN_EMAIL?.trim();
    const password = process.env.ADMIN_PASSWORD;
    if (!admin && email && password) {
      db.prepare("INSERT OR IGNORE INTO users (role, name, email, password_hash) VALUES ('admin', 'Administrator', ?, ?)")
        .run(email, hashPassword(password));
    }
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}

// One connection, reused across hot reloads in development.
const g = globalThis as unknown as { __apDb?: DatabaseSync };
export const db = g.__apDb ?? (g.__apDb = open());

type Arg = string | number | null;
// node:sqlite returns rows without a prototype; copy them into plain objects so they can be
// passed from server components to client components.
export const all = <T,>(sql: string, ...args: Arg[]) => db.prepare(sql).all(...args).map((row) => ({ ...row })) as T[];
export const one = <T,>(sql: string, ...args: Arg[]) => {
  const row = db.prepare(sql).get(...args);
  return row ? ({ ...row } as T) : undefined;
};
export const run = (sql: string, ...args: Arg[]) => db.prepare(sql).run(...args);

/** Escape a search term for LIKE ... ESCAPE '\'. */
export const like = (q: string) => `%${q.replace(/[%_\\]/g, (c) => `\\${c}`)}%`;

/** Run several statements as one all-or-nothing transaction. */
export function transaction<T>(fn: () => T): T {
  db.exec("BEGIN");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
}
