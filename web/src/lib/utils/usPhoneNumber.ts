/** Spaces, dashes, dots and parentheses may separate the digits. */
const SEPARATORS = /[\s().-]/g;

/** An optional leading +1 or 1, then the 10 digits of a US number. */
const US_NUMBER = /^(?:\+?1)?([2-9]\d{2}[2-9]\d{6})$/;

/**
 * Returns the 10 digits of a US phone number, or undefined if the value is
 * anything else. Area codes and exchanges don't start with 0 or 1.
 *
 * @example
 * parseUsPhoneNumber("+1 (866) 488-7386")
 * // "8664887386"
 */
export function parseUsPhoneNumber(value: string): string | undefined {
  return US_NUMBER.exec(value.replace(SEPARATORS, ""))?.[1];
}

export const isValidUsPhoneNumber = (value: string): boolean =>
  parseUsPhoneNumber(value) !== undefined;

/**
 * Formats a US phone number as 866-488-7386, or returns undefined if it
 * isn't one.
 *
 * @example
 * formatNationalPhoneNumber("+1 (866) 488-7386")
 * // "866-488-7386"
 */
export function formatNationalPhoneNumber(value?: string): string | undefined {
  const digits = value ? parseUsPhoneNumber(value) : undefined;
  return (
    digits && `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`
  );
}
