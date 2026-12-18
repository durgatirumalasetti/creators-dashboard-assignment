import "server-only";
import { randomInt, timingSafeEqual } from "node:crypto";
import { OTP_LENGTH } from "@/constants/auth";
import { table } from "@/server/db";

/**
 * One-time codes for phone sign-in, stored in the local JSON database (see db.ts).
 *
 * Each send issues a fresh random code that expires after 5 minutes, is
 * single use, and is burned after too many wrong tries. There is no SMS
 * provider here, so in development the code is printed to the `next dev`
 * terminal. To deliver real texts, call a provider (Twilio, MSG91, AWS SNS…)
 * inside `deliverCode`.
 *
 * Set DEMO_OTP_CODE in .env.local to force a fixed code (handy for demos/tests).
 */
const OTP_TTL_MS = 5 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const CODE_SPACE = 10 ** OTP_LENGTH;
const FIXED_CODE = process.env.DEMO_OTP_CODE;

interface OtpRecord {
  code: string;
  expiresAt: number;
  attempts: number;
}

const codes = table<OtpRecord>("otps");

function generateCode(): string {
  return FIXED_CODE ?? String(randomInt(CODE_SPACE)).padStart(OTP_LENGTH, "0");
}

function deliverCode(phoneE164: string, code: string): void {
  if (process.env.NODE_ENV !== "production") {
    console.info(`[otp] Verification code for ${phoneE164}: ${code}`);
  }
}

export function sendOtp(phoneE164: string): void {
  const code = generateCode();
  codes.set(phoneE164, { code, expiresAt: Date.now() + OTP_TTL_MS, attempts: 0 });
  deliverCode(phoneE164, code);
}

function sameCode(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

/** Single use: a correct code is consumed; expired or over-tried codes are dropped. */
export function verifyOtp(phoneE164: string, code: string): boolean {
  const record = codes.get(phoneE164);
  if (!record) return false;

  if (record.expiresAt < Date.now() || record.attempts >= MAX_ATTEMPTS) {
    codes.delete(phoneE164);
    return false;
  }

  if (!sameCode(record.code, code)) {
    codes.set(phoneE164, { ...record, attempts: record.attempts + 1 });
    return false;
  }

  codes.delete(phoneE164);
  return true;
}
