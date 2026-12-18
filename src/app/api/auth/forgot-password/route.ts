import { errorResponse, HTTP_STATUS, readJson } from "@/server/http";
import { sendPasswordResetLink } from "@/server/users";
import { isValidEmail } from "@/lib/validation";
import type { AuthSuccessResponse, ForgotPasswordRequest } from "@/types/auth";

/**
 * POST /api/auth/forgot-password — sends (or re-sends) a reset link.
 * Always answers 200 for a well-formed email so the response never reveals
 * whether an account exists.
 */
export async function POST(request: Request) {
  const body = await readJson<ForgotPasswordRequest>(request);
  const email = body?.email;

  if (typeof email !== "string" || !isValidEmail(email)) {
    return errorResponse("INVALID_REQUEST", HTTP_STATUS.badRequest);
  }

  sendPasswordResetLink(email);
  const payload: AuthSuccessResponse = { ok: true };
  return Response.json(payload);
}
