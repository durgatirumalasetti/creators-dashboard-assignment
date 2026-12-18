import { errorResponse, HTTP_STATUS, readJson } from "@/server/http";
import { findProfileByOwner, toSessionProfile } from "@/server/profiles";
import { ownerKey, startSession } from "@/server/session";
import { verifyCredentials } from "@/server/users";
import type { LoginRequest, SignInResponse } from "@/types/auth";

/** POST /api/auth/login — verifies email + password. */
export async function POST(request: Request) {
  const body = await readJson<LoginRequest>(request);
  const email = body?.email;
  const password = body?.password;

  if (typeof email !== "string" || typeof password !== "string" || !password) {
    return errorResponse("INVALID_REQUEST", HTTP_STATUS.badRequest);
  }

  if (!verifyCredentials(email, password)) {
    return errorResponse("INVALID_CREDENTIALS", HTTP_STATUS.unauthorized);
  }

  const owner = ownerKey({ email });
  const profile = owner ? findProfileByOwner(owner) : undefined;
  await startSession({ email }, profile && toSessionProfile(profile));
  const payload: SignInResponse = { ok: true, hasProfile: profile !== undefined };
  return Response.json(payload);
}
