import { errorResponse, HTTP_STATUS, readJson } from "@/server/http";
import { startSession } from "@/server/session";
import { createUser, userExists } from "@/server/users";
import { isStrongPassword, isValidEmail } from "@/lib/validation";
import type { AuthSuccessResponse, SignupRequest } from "@/types/auth";

/** POST /api/auth/signup — creates a creator account with email + password. */
export async function POST(request: Request) {
  const body = await readJson<SignupRequest>(request);
  const email = body?.email;
  const password = body?.password;

  if (typeof email !== "string" || !isValidEmail(email) || typeof password !== "string") {
    return errorResponse("INVALID_REQUEST", HTTP_STATUS.badRequest);
  }

  if (!isStrongPassword(password)) {
    return errorResponse("WEAK_PASSWORD", HTTP_STATUS.badRequest);
  }

  if (userExists(email)) {
    return errorResponse("EMAIL_TAKEN", HTTP_STATUS.conflict);
  }

  createUser(email, password);
  await startSession({ email });
  const payload: AuthSuccessResponse = { ok: true };
  return Response.json(payload, { status: HTTP_STATUS.created });
}
