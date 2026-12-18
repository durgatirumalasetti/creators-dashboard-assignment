import { errorResponse, HTTP_STATUS, readJson } from "@/server/http";
import { sendOtp } from "@/server/otp";
import { toE164 } from "@/lib/phone";
import type { AuthSuccessResponse, SendOtpRequest } from "@/types/auth";

/** POST /api/auth/otp/send — issues a one-time code for the given mobile number. */
export async function POST(request: Request) {
  const body = await readJson<SendOtpRequest>(request);
  const phone = typeof body?.phone === "string" ? toE164(body.phone) : null;

  if (!phone) {
    return errorResponse("INVALID_REQUEST", HTTP_STATUS.badRequest);
  }

  sendOtp(phone);
  const payload: AuthSuccessResponse = { ok: true };
  return Response.json(payload);
}
