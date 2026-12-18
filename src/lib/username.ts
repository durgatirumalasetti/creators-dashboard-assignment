/**
 * Public handle used in the creator URL ("creators.app/<username>").
 * Lowercase letters, digits, dots and underscores; 3–30 characters.
 */
export const USERNAME_RULES = {
  minLength: 3,
  maxLength: 30,
  allowed: /^[a-z0-9._]+$/,
} as const;

const DISALLOWED = /[^a-z0-9._]/g;

/** Live input filter: lowercases and drops characters a handle can't contain. */
export function sanitizeUsername(value: string): string {
  return value
    .toLowerCase()
    .replace(DISALLOWED, "")
    .slice(0, USERNAME_RULES.maxLength);
}

export function isValidUsername(value: string): boolean {
  return (
    value.length >= USERNAME_RULES.minLength &&
    value.length <= USERNAME_RULES.maxLength &&
    USERNAME_RULES.allowed.test(value)
  );
}

/** Longest first / last name accepted. */
export const NAME_MAX_LENGTH = 50;

/**
 * Alternatives offered when a handle is taken ("Try: aanya.kapoor  aanya_k  itsaanya").
 * Pure — the server filters out the ones that are also taken.
 */
export function usernameCandidates(
  firstName: string,
  lastName: string,
  username: string,
): string[] {
  const first = sanitizeUsername(firstName);
  const last = sanitizeUsername(lastName);
  const base = first || username;
  const candidates = [
    first && last && `${first}.${last}`,
    first && last && `${first}_${last[0]}`,
    first && `its${first}`,
    ...Array.from(
      { length: SUGGESTION_NUMBERED_FALLBACKS },
      (_, index) => base && `${base}${index + 1}`,
    ),
  ];
  return [
    ...new Set(candidates.filter((value): value is string => Boolean(value))),
  ]
    .map(sanitizeUsername)
    .filter((value) => value !== username && isValidUsername(value));
}

/** How many suggestion chips to show. */
export const USERNAME_SUGGESTION_COUNT = 3;
/** "aanya1", "aanya2"… tried after the name-based ideas. */
const SUGGESTION_NUMBERED_FALLBACKS = 9;
