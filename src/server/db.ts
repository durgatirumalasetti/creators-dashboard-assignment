import "server-only";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/**
 * Tiny JSON-file database for local development — no install, no server.
 *
 * Everything lives in `.data/db.json` (git-ignored), so users, usernames,
 * one-time codes, availability and site themes survive `next dev` restarts.
 * The file is re-read on every access: route handlers and pages may be
 * bundled (or run) separately, and reading fresh keeps them all in sync.
 * Delete the `.data` folder to reset the demo.
 *
 * Swap for a real database in production; the `Table` API is the only contract.
 */
// Vercel's project folder is read-only; only the temp dir is writable there
// (per instance, wiped on cold start: fine for a demo, sessions live in cookies).
export const DATA_DIR =
  process.env.DATA_DIR ??
  (process.env.VERCEL ? path.join(os.tmpdir(), "booking-app-data") : path.join(process.cwd(), ".data"));
const DB_FILE = path.join(DATA_DIR, "db.json");
const JSON_INDENT = 2;

type Rows = Record<string, unknown>;
type Database = Record<string, Rows>;

function readDb(): Database {
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8")) as Database;
  } catch {
    // Missing or half-written file: start empty (seeds re-create demo data).
    return {};
  }
}

function writeDb(db: Database): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const json = JSON.stringify(db, null, JSON_INDENT);
  const temp = `${DB_FILE}.${process.pid}.tmp`;
  try {
    // Write-then-rename so a crash never leaves a truncated db.json.
    fs.writeFileSync(temp, json);
    fs.renameSync(temp, DB_FILE);
  } catch {
    // Windows can refuse the rename while another program has the file open.
    fs.rmSync(temp, { force: true });
    fs.writeFileSync(DB_FILE, json);
  }
}

export interface Table<T> {
  get(key: string): T | undefined;
  has(key: string): boolean;
  set(key: string, value: T): void;
  delete(key: string): boolean;
  values(): T[];
}

/** A named key → record collection inside db.json. */
export function table<T>(name: string): Table<T> {
  function rows(): Rows {
    return readDb()[name] ?? {};
  }

  function update(change: (rows: Rows) => void): void {
    const db = readDb();
    const current = (db[name] ??= {});
    change(current);
    writeDb(db);
  }

  return {
    get: (key) => {
      const all = rows();
      return Object.hasOwn(all, key) ? (all[key] as T) : undefined;
    },
    has: (key) => Object.hasOwn(rows(), key),
    values: () => Object.values(rows()) as T[],
    set: (key, value) => update((all) => {
      all[key] = value;
    }),
    delete: (key) => {
      if (!Object.hasOwn(rows(), key)) return false;
      update((all) => {
        delete all[key];
      });
      return true;
    },
  };
}
