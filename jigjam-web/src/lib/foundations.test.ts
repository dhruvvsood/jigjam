import { getDeviceId } from "./deviceId";
import { scrubUrl } from "./analytics";

describe("getDeviceId", () => {
  beforeEach(() => localStorage.clear());

  it("creates a UUID once and returns the same one after", () => {
    const a = getDeviceId();
    expect(a).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(getDeviceId()).toBe(a);
    expect(localStorage.getItem("jigjam.deviceId")).toBe(a);
  });

  it("replaces a corrupted stored value", () => {
    localStorage.setItem("jigjam.deviceId", "garbage");
    expect(getDeviceId()).not.toBe("garbage");
  });

  it("still works when storage is blocked", () => {
    const spy = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const a = getDeviceId();
    expect(getDeviceId()).toBe(a);
    spy.mockRestore();
  });
});

describe("scrubUrl", () => {
  it("never lets a table code or result slug into analytics", () => {
    expect(scrubUrl("https://jigjam.gg/t/PQ482X?ref=wa")).toBe("https://jigjam.gg/t/:code?ref=wa");
    expect(scrubUrl("/t/pq4-82x")).toBe("/t/:code");
    expect(scrubUrl("/r/aB3_x9")).toBe("/r/:slug");
    expect(scrubUrl("/new")).toBe("/new");
  });
});
