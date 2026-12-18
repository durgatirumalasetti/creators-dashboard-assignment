import { errorResponse, HTTP_STATUS, readJson } from "@/server/http";
import { userExists } from "@/server/users";
import { isValidEmail } from "@/lib/validation";
import type { CheckEmailRequest, CheckEmailResponse } from "@/types/auth";

/** POST /api/auth/check-email — tells the client whether to sign in or sign up. */
export async function POST(request: Request) {
  const body = await readJson<CheckEmailRequest>(request);
  const email = body?.email;

  if (typeof email !== "string") {
    return errorResponse("INVALID_REQUEST", HTTP_STATUS.badRequest);
  }
  if (!isValidEmail(email)) {
    return errorResponse("INVALID_EMAIL", HTTP_STATUS.badRequest);
  }

  const payload: CheckEmailResponse = { exists: userExists(email) };
  return Response.json(payload);
}
