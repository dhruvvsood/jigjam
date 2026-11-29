import express from "express";
import helmet from "helmet";
import cors from "cors";
import * as Sentry from "@sentry/node";
import type { Env } from "./config/env.js";
import type { Logger } from "./shared/logger.js";
import { errorHandler, notFoundHandler } from "./shared/errorHandler.js";
import { healthRoutes, type HealthCheck } from "./modules/health/health.routes.js";

export type AppDeps = { env: Env; logger: Logger; checkDb?: HealthCheck };

/** Builds the Express app without listening, so tests can drive it with supertest. */
export function createApp({ env, logger, checkDb }: AppDeps) {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1); // behind Railway/Fly's proxy; needed for per-IP limits
  app.use(helmet());
  app.use(cors({ origin: env.WEB_ORIGINS }));
  app.use(express.json({ limit: "100kb" }));

  app.use(healthRoutes(checkDb));
  // M2/M3 mount here: tables, images, results.

  app.use(notFoundHandler);
  if (env.SENTRY_DSN) Sentry.setupExpressErrorHandler(app);
  app.use(errorHandler(logger));
  return app;
}
