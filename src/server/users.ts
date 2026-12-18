import "server-only";
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { table } from "@/server/db";

/**
 * User accounts, stored in the local JSON database (see db.ts).
 * Swap for a real database without changing the API route contracts.
 */

const HASH_KEY_LENGTH = 64;
const SALT_BYTES = 16;

interface UserRecord {
  email: string;
  passwordHash: string;
  salt: string;
}

const DEMO_ACCOUNT = {
  email: process.env.DEMO_EMAIL ?? "aanya@example.com",
  password: process.env.DEMO_PASSWORD ?? "Password@123",
};

const users = table<UserRecord>("users");

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function hashPassword(password: string, salt: string): string {
  return scryptSync(password, salt, HASH_KEY_LENGTH).toString("hex");
}

export function createUser(email: string, password: string): void {
  const salt = randomBytes(SALT_BYTES).toString("hex");
  users.set(normalizeEmail(email), {
    email: normalizeEmail(email),
    salt,
    passwordHash: hashPassword(password, salt),
  });
}

export function userExists(email: string): boolean {
  return users.has(normalizeEmail(email));
}

export function verifyCredentials(email: string, password: string): boolean {
  const user = users.get(normalizeEmail(email));
  if (!user) return false;
  const candidate = Buffer.from(hashPassword(password, user.salt), "hex");
  const stored = Buffer.from(user.passwordHash, "hex");
  return candidate.length === stored.length && timingSafeEqual(candidate, stored);
}

// Seed the demo account once; later runs keep whatever is stored.
if (!userExists(DEMO_ACCOUNT.email)) {
  createUser(DEMO_ACCOUNT.email, DEMO_ACCOUNT.password);
}

/**
 * Demo stand-in for an email provider: issues a single-use reset token for
 * known accounts. Unknown emails are silently ignored (no account enumeration).
 */
const RESET_TOKEN_BYTES = 32;
const resetTokens = table<string>("resetTokens");

export function sendPasswordResetLink(email: string): void {
  const key = normalizeEmail(email);
  if (!users.has(key)) return;
  resetTokens.set(key, randomBytes(RESET_TOKEN_BYTES).toString("hex"));
}
