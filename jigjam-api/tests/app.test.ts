import request from "supertest";
import express from "express";
import { z } from "zod";
import { createApp } from "../src/app.js";
import { loadEnv } from "../src/config/env.js";
import { createLogger } from "../src/shared/logger.js";
import { validate } from "../src/shared/validate.js";
import { errorHandler } from "../src/shared/errorHandler.js";
import { createTableBody } from "../src/modules/tables/tables.dto.js";

const env = loadEnv({ NODE_ENV: "test" });
const logger = createLogger("silent", false);

describe("app", () => {
  it("GET /health is ok without a database check", async () => {
    const res = await request(createApp({ env, logger })).get("/health");
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ ok: true, data: { status: "ok", db: "not_checked" } });
  });

  it("GET /health is 503 when the database is down", async () => {
    const res = await request(createApp({ env, logger, checkDb: async () => { throw new Error("down"); } })).get("/health");
    expect(res.status).toBe(503);
    expect(res.body.data).toMatchObject({ status: "degraded", db: false });
  });

  it("answers unknown routes with the JSON error shape", async () => {
    const res = await request(createApp({ env, logger })).get("/nope");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ ok: false, error: { code: "not_found", message: "Not found" } });
  });

  it("sends CORS headers only to the web app's origin", async () => {
    const app = createApp({ env, logger });
    const good = await request(app).get("/health").set("Origin", "http://localhost:3000");
    expect(good.headers["access-control-allow-origin"]).toBe("http://localhost:3000");
    const bad = await request(app).get("/health").set("Origin", "https://evil.example");
    expect(bad.headers["access-control-allow-origin"]).toBeUndefined();
  });

  it("rejects malformed JSON with 400, not 500", async () => {
    const app = createApp({ env, logger });
    const res = await request(app).post("/health").set("Content-Type", "application/json").send("{oops");
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("bad_json");
  });
});

describe("validate middleware", () => {
  const app = express();
  app.use(express.json());
  app.post("/t", validate(createTableBody), (req, res) => {
    res.json(req.body);
  });
  app.use(errorHandler(logger));

  it("fills defaults and passes valid bodies through", async () => {
    const res = await request(app).post("/t").send({ imageId: "6f1c1f5e-0a3b-4c7e-9d2a-1b2c3d4e5f60" });
    expect(res.status).toBe(200);
    expect(res.body.pieceTarget).toBe(100);
  });

  it("lists every problem in a 400", async () => {
    const res = await request(app).post("/t").send({ imageId: "x", pieceTarget: 99 });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe("bad_request");
    expect(res.body.error.details.map((d: { path: string }) => d.path).sort()).toEqual(["imageId", "pieceTarget"]);
  });

  it("works for params too", async () => {
    const a = express();
    a.get("/x/:code", validate(z.object({ code: z.string().length(2) }), "params"), (_req, res) => {
      res.json(res.locals.validated);
    });
    a.use(errorHandler(logger));
    expect((await request(a).get("/x/ab")).body).toEqual({ params: { code: "ab" } });
    expect((await request(a).get("/x/abc")).status).toBe(400);
  });
});
