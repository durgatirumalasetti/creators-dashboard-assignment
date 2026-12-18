import { endSession } from "@/server/session";

/** POST /api/auth/logout — ends the current session (safe to call when already signed out). */
export async function POST() {
  await endSession();
  return Response.json({ ok: true });
}
