import { generateTableCode, isValidCode, normalizeCode, TABLE_CODE_ALPHABET } from "../src/shared/tableCode.js";
import { generateHostKey, hashHostKey, verifyHostKey } from "../src/shared/hostKey.js";
import { TokenBucket } from "../src/shared/rateLimit.js";

describe("table codes", () => {
  it("matches the web app's 30-character alphabet", () => {
    expect(TABLE_CODE_ALPHABET).toBe("ABCDEFGHJKMNPQRSTVWXYZ23456789");
    expect(TABLE_CODE_ALPHABET).toHaveLength(30);
  });
  it("always generates valid 6-character codes", () => {
    for (let i = 0; i < 2000; i++) expect(isValidCode(generateTableCode())).toBe(true);
  });
  it("normalizes what people type", () => {
    expect(normalizeCode(" pq4-82x ")).toBe("PQ482X");
  });
  it.each(["PQ482", "PQ482XY", "PQ482O", "PQ4821", "PQ482L"])("rejects %s", (c) => {
    expect(isValidCode(c)).toBe(false);
  });
});

describe("host keys", () => {
  it("are long, random and verify only against their own hash", () => {
    const a = generateHostKey();
    const b = generateHostKey();
    expect(a).not.toBe(b);
    expect(Buffer.from(a, "base64url")).toHaveLength(32);
    const h = hashHostKey(a);
    expect(h).toMatch(/^[0-9a-f]{64}$/);
    expect(verifyHostKey(a, h)).toBe(true);
    expect(verifyHostKey(b, h)).toBe(false);
    expect(verifyHostKey(a, "abc")).toBe(false);
  });
});

describe("TokenBucket", () => {
  it("allows a burst up to capacity, then refills over time", () => {
    let now = 0;
    const b = new TokenBucket(3, 3, () => now);
    expect([b.take(), b.take(), b.take(), b.take()]).toEqual([true, true, true, false]);
    now = 340; // ~1 token back
    expect(b.take()).toBe(true);
    expect(b.take()).toBe(false);
  });
});
