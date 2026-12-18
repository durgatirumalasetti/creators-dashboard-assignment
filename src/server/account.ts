import "server-only";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { formatPhoneInput } from "@/lib/phone";
import { findProfileByOwner } from "@/server/profiles";
import { getSession, ownerKey } from "@/server/session";

/** What the dashboard shows for the signed-in creator. */
export interface DashboardAccount {
  name: string;
  initials: string;
  /** Email, or the formatted mobile number for phone sign-ins. */
  contact: string;
  username: string;
}

function initialsOf(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

/**
 * The signed-in creator, for dashboard pages. Sends signed-out visitors to
 * sign in, and signed-in users without a profile to finish onboarding.
 */
export async function requireDashboardAccount(): Promise<DashboardAccount> {
  const session = await getSession();
  if (!session) redirect(ROUTES.signIn);

  const owner = ownerKey(session);
  const profile = session.profile ?? (owner ? findProfileByOwner(owner) : undefined);
  if (!profile) redirect(ROUTES.profileSetup);

  return {
    name: `${profile.firstName} ${profile.lastName}`,
    initials: initialsOf(profile.firstName, profile.lastName),
    contact: session.email ?? formatPhoneInput(session.phone ?? ""),
    username: profile.username,
  };
}
