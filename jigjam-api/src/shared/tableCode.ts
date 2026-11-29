import { randomInt } from "node:crypto";

/** 30 characters: no 0, O, 1, I or L, so codes survive being read aloud on a call. Same as jigjam-web. */
export const TABLE_CODE_ALPHABET = "ABCDEFGHJKMNPQRSTVWXYZ23456789";
export const TABLE_CODE_LENGTH = 6;

export function generateTableCode(): string {
  let code = "";
  for (let i = 0; i < TABLE_CODE_LENGTH; i++) code += TABLE_CODE_ALPHABET[randomInt(TABLE_CODE_ALPHABET.length)];
  return code;
}

/** Uppercases and strips spaces and dashes ("pq4-82x" → "PQ482X"). */
export function normalizeCode(input: string): string {
  return input.toUpperCase().replace(/[\s-]/g, "");
}

export function isValidCode(code: string): boolean {
  if (code.length !== TABLE_CODE_LENGTH) return false;
  for (const ch of code) if (!TABLE_CODE_ALPHABET.includes(ch)) return false;
  return true;
}
