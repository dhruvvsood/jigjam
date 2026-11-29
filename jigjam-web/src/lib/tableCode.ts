/** 30 characters: no 0/O, 1/I/L or U, so codes are easy to read aloud and type. */
export const TABLE_CODE_ALPHABET = "ABCDEFGHJKMNPQRSTVWXYZ23456789";
export const TABLE_CODE_LENGTH = 6;

const VALID = new RegExp(`^[${TABLE_CODE_ALPHABET}]{${TABLE_CODE_LENGTH}}$`);

/** Uppercases and strips spaces and dashes: " pq4-82x " → "PQ482X". */
export function normalizeCode(input: string): string {
  return input.replace(/[\s-]/g, "").toUpperCase();
}

/** True only for an already-normalised 6-character code from the alphabet. */
export function isValidCode(code: string): boolean {
  return VALID.test(code);
}

/** "PQ482X" → "PQ4-82X" for display. */
export function formatCode(code: string): string {
  return code.length === TABLE_CODE_LENGTH ? `${code.slice(0, 3)}-${code.slice(3)}` : code;
}
