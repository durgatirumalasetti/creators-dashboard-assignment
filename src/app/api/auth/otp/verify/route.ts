import { OTP_LENGTH } from "@/constants/auth";
import { toE164 } from "@/lib/phone";
import { errorResponse, HTTP_STATUS, readJson } from "@/server/http";
import { verifyOtp } from "@/server/otp";
import { findProfileByOwner, toSessionProfile } from "@/server/profiles";
import { ownerKey, startSession } from "@/server/session";
import type { SignInResponse, VerifyOtpRequest } from "@/types/auth";

const CODE_PATTERN = new RegExp(`^\\d{${OTP_LENGTH}}$`);

/** POST /api/auth/otp/verify — checks the one-time code sent to a mobile number. */
export async function POST(request: Request) {
  const body = await readJson<VerifyOtpRequest>(request);
  const phone = typeof body?.phone === "string" ? toE164(body.phone) : null;
  const code = typeof body?.code === "string" ? body.code : "";

  if (!phone || !CODE_PATTERN.test(code)) {
    return errorResponse("INVALID_REQUEST", HTTP_STATUS.badRequest);
  }

  if (!verifyOtp(phone, code)) {
    return errorResponse("INVALID_CODE", HTTP_STATUS.unauthorized);
  }

  const owner = ownerKey({ phone });
  const profile = owner ? findProfileByOwner(owner) : undefined;
  await startSession({ phone }, profile && toSessionProfile(profile));
  const payload: SignInResponse = { ok: true, hasProfile: profile !== undefined };
  return Response.json(payload);
}
