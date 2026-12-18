import "server-only";
import { USERNAME_SUGGESTION_COUNT, usernameCandidates } from "@/lib/username";
import { table } from "@/server/db";
import type { SessionProfile } from "@/server/session";

/**
 * Creator profiles, keyed by username, stored in the local JSON database (see db.ts).
 * A username stays taken across restarts once someone claims it.
 * DEMO_TAKEN_USERNAME is pre-registered so the "username taken" path can be tried.
 */
interface ProfileRecord {
  firstName: string;
  lastName: string;
  username: string;
  avatarId?: string;
  /** Who created it — see ownerKey() in session.ts. Seeded demo profiles have none. */
  owner?: string;
}

const DEMO_TAKEN_USERNAME = process.env.DEMO_TAKEN_USERNAME ?? "creator";

const profiles = table<ProfileRecord>("profiles");

if (!profiles.has(DEMO_TAKEN_USERNAME)) {
  profiles.set(DEMO_TAKEN_USERNAME, {
    firstName: "Demo",
    lastName: "Creator",
    username: DEMO_TAKEN_USERNAME,
  });
}

export function isUsernameTaken(username: string): boolean {
  return profiles.has(username);
}

/** Up to `count` free alternatives for a taken handle. */
export function suggestUsernames(firstName: string, lastName: string, username: string): string[] {
  return usernameCandidates(firstName, lastName, username)
    .filter((candidate) => !profiles.has(candidate))
    .slice(0, USERNAME_SUGGESTION_COUNT);
}

/** Returns false when the username is already taken. */
export function createProfile(profile: ProfileRecord): boolean {
  if (profiles.has(profile.username)) return false;
  profiles.set(profile.username, profile);
  return true;
}

/** The profile a signed-in user created (their most recent one). */
export function findProfileByOwner(owner: string): ProfileRecord | undefined {
  return profiles.values().findLast((profile) => profile.owner === owner);
}

/** The part of a profile that travels in the session cookie. */
export function toSessionProfile(profile: ProfileRecord): SessionProfile {
  return { firstName: profile.firstName, lastName: profile.lastName, username: profile.username };
}
