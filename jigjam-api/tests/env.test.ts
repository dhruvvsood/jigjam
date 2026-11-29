import { loadEnv } from "../src/config/env.js";

describe("loadEnv", () => {
  it("has working dev defaults with an empty environment", () => {
    const env = loadEnv({});
    expect(env.PORT).toBe(4000);
    expect(env.WEB_ORIGINS).toEqual(["http://localhost:3000"]);
    expect(env.SENTRY_DSN).toBeUndefined();
  });
  it("splits a comma-separated list of origins", () => {
    expect(loadEnv({ WEB_ORIGINS: "https://jigjam.gg, https://www.jigjam.gg" }).WEB_ORIGINS).toEqual([
      "https://jigjam.gg",
      "https://www.jigjam.gg",
    ]);
  });
  it("treats an empty SENTRY_DSN as unset", () => {
    expect(loadEnv({ SENTRY_DSN: "" }).SENTRY_DSN).toBeUndefined();
  });
  it("names every bad variable", () => {
    expect(() => loadEnv({ PORT: "abc", DATABASE_URL: "nope" })).toThrow(/PORT[\s\S]*DATABASE_URL/);
  });
});
