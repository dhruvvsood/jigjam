import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

/** 32 random bytes, base64url. Returned to the host once; only the hash is stored. */
export function generateHostKey(): string {
  return randomBytes(32).toString("base64url");
}

export function hashHostKey(key: string): string {
  return createHash("sha256").update(key, "utf8").digest("hex");
}

export function verifyHostKey(key: string, storedHash: string): boolean {
  const a = Buffer.from(hashHostKey(key), "hex");
  const b = Buffer.from(storedHash, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}
