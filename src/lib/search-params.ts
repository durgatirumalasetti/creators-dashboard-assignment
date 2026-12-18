import { QUERY_KEYS } from "@/constants/routes";
import { toE164 } from "@/lib/phone";
import { isValidUsername } from "@/lib/username";
import { isValidEmail } from "@/lib/validation";

type SearchParams = Record<string, string | string[] | undefined>;

/** Returns the `?email=` value when present and well-formed. */
export function getEmailParam(searchParams: SearchParams): string | undefined {
  const value = searchParams[QUERY_KEYS.email];
  const email = Array.isArray(value) ? value[0] : value;
  return email && isValidEmail(email) ? email.trim() : undefined;
}

/** Returns the `?phone=` value in E.164 form when it is a complete number. */
export function getPhoneParam(searchParams: SearchParams): string | undefined {
  const value = searchParams[QUERY_KEYS.phone];
  const phone = Array.isArray(value) ? value[0] : value;
  return (phone && toE164(phone)) || undefined;
}

/** Returns the `?username=` value when it is a valid handle. */
export function getUsernameParam(
  searchParams: SearchParams,
): string | undefined {
  const value = searchParams[QUERY_KEYS.username];
  const username = Array.isArray(value) ? value[0] : value;
  return username && isValidUsername(username) ? username : undefined;
}
