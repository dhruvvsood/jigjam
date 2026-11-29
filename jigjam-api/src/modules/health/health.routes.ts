import { Router } from "express";
import { ok } from "../../shared/ApiResponse.js";

export type HealthCheck = () => Promise<boolean>;

/** GET /health — liveness for the host, plus a database check when one is wired in. */
export function healthRoutes(checkDb?: HealthCheck): Router {
  const router = Router();
  router.get("/health", async (_req, res) => {
    const db = checkDb ? await checkDb().catch(() => false) : undefined;
    const status = db === false ? 503 : 200;
    res.status(status).json(ok({ status: db === false ? "degraded" : "ok", db: db ?? "not_checked", uptimeS: Math.round(process.uptime()) }));
  });
  return router;
}
