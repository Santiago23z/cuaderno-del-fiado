/**
 * Pure money helpers: formatting and parsing of Colombian pesos (COP).
 * Amounts are always treated as integers (no decimals).
 */

/** Removes every non-digit character and returns the digit string. */
function onlyDigits(raw: string): string {
  return raw.replace(/\D/g, "");
}

/** Adds the thousands separator (".") to a non-negative integer string. */
function withThousandsDots(digits: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/**
 * Formats an integer amount of pesos as "$ 125.000".
 * Rounds to the nearest peso and keeps the sign if negative.
 */
export function formatCOP(amount: number): string {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? "-" : "";
  const abs = Math.abs(rounded).toString();
  return `${sign}$ ${withThousandsDots(abs)}`;
}

/**
 * Parses a user-typed amount like "12.500" or "12,500" or "12500"
 * into the integer 12500. Returns 0 for empty/invalid input.
 */
export function parseAmountInput(raw: string): number {
  const digits = onlyDigits(raw);
  if (!digits) return 0;
  return parseInt(digits, 10);
}

/**
 * Formats raw user input (digits, possibly with other characters mixed in)
 * as a live "12.500" string, meant to be used as the value of a
 * controlled numeric input while the user types.
 */
export function formatAmountTyped(raw: string): string {
  const digits = onlyDigits(raw);
  if (!digits) return "";
  // Strip leading zeros but keep at least one digit.
  const withoutLeadingZeros = digits.replace(/^0+(?=\d)/, "");
  return withThousandsDots(withoutLeadingZeros);
}
