/**
 * Indian mobile numbers, as in the Figma placeholder "+91 00000 00000".
 */
export const PHONE_FORMAT = {
  countryCode: "91",
  nationalLength: 10,
  groupSize: 5,
} as const;

const NON_DIGITS = /\D/g;

const DISPLAY_PREFIX = `+${PHONE_FORMAT.countryCode}`;

/** Extracts the 10-digit national number from whatever the user typed. */
function toNationalDigits(value: string): string {
  const trimmed = value.trim();
  // Drop the "+91" we render ourselves so its digits aren't read as input.
  const withoutPrefix = trimmed.startsWith(DISPLAY_PREFIX)
    ? trimmed.slice(DISPLAY_PREFIX.length)
    : trimmed;
  let digits = withoutPrefix.replace(NON_DIGITS, "");
  if (
    digits.startsWith(PHONE_FORMAT.countryCode) &&
    digits.length > PHONE_FORMAT.nationalLength
  ) {
    digits = digits.slice(PHONE_FORMAT.countryCode.length);
  }
  return digits.slice(0, PHONE_FORMAT.nationalLength);
}

/** Live input mask: "9876543210" → "+91 98765 43210". */
export function formatPhoneInput(value: string): string {
  const digits = toNationalDigits(value);
  if (!digits) return "";
  const head = digits.slice(0, PHONE_FORMAT.groupSize);
  const tail = digits.slice(PHONE_FORMAT.groupSize);
  return [DISPLAY_PREFIX, head, tail].filter(Boolean).join(" ");
}

/** Returns the E.164 form ("+919876543210") when complete, otherwise null. */
export function toE164(value: string): string | null {
  const digits = toNationalDigits(value);
  return digits.length === PHONE_FORMAT.nationalLength
    ? `${DISPLAY_PREFIX}${digits}`
    : null;
}

export function isValidPhone(value: string): boolean {
  return toE164(value) !== null;
}
