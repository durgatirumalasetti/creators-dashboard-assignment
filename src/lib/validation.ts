const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PASSWORD_RULES = {
  minLength: 8,
  letter: /[A-Za-z]/,
  number: /\d/,
  symbol: /[^A-Za-z0-9\s]/,
} as const;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

/** "Use 8+ characters with a mix of letters, numbers & symbols." */
export function isStrongPassword(value: string): boolean {
  return (
    value.length >= PASSWORD_RULES.minLength &&
    PASSWORD_RULES.letter.test(value) &&
    PASSWORD_RULES.number.test(value) &&
    PASSWORD_RULES.symbol.test(value)
  );
}
