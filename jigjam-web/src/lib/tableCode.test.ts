import { TABLE_CODE_ALPHABET, formatCode, isValidCode, normalizeCode } from "./tableCode";

describe("table codes", () => {
  it("uses 30 unambiguous characters", () => {
    expect(TABLE_CODE_ALPHABET).toHaveLength(30);
    for (const ch of ["0", "O", "1", "I", "L", "U"]) expect(TABLE_CODE_ALPHABET).not.toContain(ch);
  });

  it("normalises spaces, dashes and lower case", () => {
    expect(normalizeCode(" pq4-82x ")).toBe("PQ482X");
    expect(normalizeCode("pq4 82x")).toBe("PQ482X");
  });

  it("accepts a 6-character code from the alphabet", () => {
    expect(isValidCode("PQ482X")).toBe(true);
  });

  it.each([
    ["PQ482", "too short"],
    ["PQ482XY", "too long"],
    ["PQ4O2X", "letter O"],
    ["PQ412X", "digit 1"],
    ["PQ4L2X", "letter L"],
    ["pq482x", "not normalised"],
  ])("rejects %s (%s)", (code) => {
    expect(isValidCode(code)).toBe(false);
  });

  it("formats a code with a dash in the middle", () => {
    expect(formatCode("PQ482X")).toBe("PQ4-82X");
  });
});
