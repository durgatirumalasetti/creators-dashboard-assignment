import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { io } from "next/cache";
import { cookies } from "next/headers";

/**
 * Sign-in sessions: a signed, httpOnly cookie that carries the signed-in
 * identity (and, once onboarding is done, the creator's profile summary).
 *
 * Stateless on purpose: serverless hosts (Vercel) run many short-lived
 * instances that don't share a disk, so a session must not depend on the
 * local JSON database. The HMAC signature (SESSION_SECRET) stops tampering.
 */
const SESSION_COOKIE = "session";
const SESSION_DAYS = 30;
const SECONDS_PER_DAY = 24 * 60 * 60;
const DEV_SECRET = "dev-only-session-secret-change-me";

/** Exactly one of email / phone is set, depending on how the user signed in. */
export interface SessionIdentity {
  email?: string;
  phone?: string;
}

/** What the dashboard needs about the creator, copied in after onboarding. */
export interface SessionProfile {
  firstName: string;
  lastName: string;
  username: string;
}

export interface Session extends SessionIdentity {
  profile?: SessionProfile;
}

interface SessionPayload extends Session {
  exp: number;
}

function secret(): string {
  const value = process.env.SESSION_SECRET;
  if (value) return value;
  if (process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET is not set. Add it to the deployment's environment variables.");
  }
  return DEV_SECRET;
}

function sign(data: string): string {
  return createHmac("sha256", secret()).update(data).digest("base64url");
}

/** Signs any JSON value into a cookie-safe string (see decodeSigned). */
export function encodeSigned(payload: unknown): string {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${data}.${sign(data)}`;
}

/** The value encodeSigned produced, or null when missing, malformed or tampered with. */
export function decodeSigned<T>(token: string): T | null {
  const [data, signature] = token.split(".");
  if (!data || !signature) return null;
  const expected = Buffer.from(sign(data));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    return JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

/** Stable key that links a signed-in identity to the profile it created. */
export function ownerKey(identity: SessionIdentity): string | null {
  if (identity.email) return `email:${identity.email.trim().toLowerCase()}`;
  if (identity.phone) return `phone:${identity.phone}`;
  return null;
}

async function writeSession(session: Session): Promise<void> {
  const maxAge = SESSION_DAYS * SECONDS_PER_DAY;
  const payload: SessionPayload = {
    email: session.email,
    phone: session.phone,
    profile: session.profile,
    exp: Date.now() + maxAge * 1000,
  };
  (await cookies()).set(SESSION_COOKIE, encodeSigned(payload), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  });
}

/** Call from a Route Handler after a successful sign-in / sign-up. */
export async function startSession(identity: SessionIdentity, profile?: SessionProfile): Promise<void> {
  await writeSession({ ...identity, profile });
}

/** Call from a Route Handler once the signed-in user has created their profile. */
export async function attachProfileToSession(profile: SessionProfile): Promise<void> {
  const session = await getSession();
  if (!session) return;
  await writeSession({ email: session.email, phone: session.phone, profile });
}

/** Call from a Route Handler to sign out: clears the cookie. */
export async function endSession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getSession(): Promise<Session | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  // Reads the clock: request-time only (Cache Components).
  await io();
  const payload = decodeSigned<SessionPayload>(token);
  if (!payload || payload.exp < Date.now()) return null;
  return { email: payload.email, phone: payload.phone, profile: payload.profile };
}
