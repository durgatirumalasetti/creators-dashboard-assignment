import "server-only";
import { cookies } from "next/headers";
import { DEFAULT_AVAILABILITY } from "@/constants/availability";
import { table } from "@/server/db";
import { decodeSigned, encodeSigned } from "@/server/session";
import type { Availability } from "@/types/availability";

/**
 * Saved availability, keyed by username. Kept in the local JSON database (see
 * db.ts) and mirrored into a signed cookie, so it survives serverless hosts
 * (Vercel) where instances don't share a disk and the temp dir is wiped.
 */
const store = table<Availability>("availability");
const AVAILABILITY_COOKIE = "availability";
const COOKIE_DAYS = 30;
const SECONDS_PER_DAY = 24 * 60 * 60;

interface AvailabilityCookie {
  username: string;
  availability: Availability;
}

async function fromCookie(username: string): Promise<Availability | null> {
  const token = (await cookies()).get(AVAILABILITY_COOKIE)?.value;
  const saved = token ? decodeSigned<AvailabilityCookie>(token) : null;
  return saved?.username === username ? saved.availability : null;
}

export async function getAvailability(username: string): Promise<Availability> {
  return (await fromCookie(username)) ?? store.get(username) ?? DEFAULT_AVAILABILITY;
}

/** Call from a Route Handler (it sets a cookie). */
export async function saveAvailability(username: string, availability: Availability): Promise<void> {
  store.set(username, availability);
  const value: AvailabilityCookie = { username, availability };
  (await cookies()).set(AVAILABILITY_COOKIE, encodeSigned(value), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_DAYS * SECONDS_PER_DAY,
  });
}

/** Whether the creator has saved availability yet — first-timers see the Bookings intro instead. */
export async function hasSavedAvailability(username: string): Promise<boolean> {
  return (await fromCookie(username)) !== null || store.has(username);
}
