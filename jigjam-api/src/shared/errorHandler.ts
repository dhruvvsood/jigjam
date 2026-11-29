import type { ErrorRequestHandler, RequestHandler } from "express";
import * as Sentry from "@sentry/node";
import { ApiError } from "./ApiError.js";
import { fail } from "./ApiResponse.js";
import type { Logger } from "./logger.js";

export const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json(fail("not_found", "Not found"));
};

export function errorHandler(logger: Logger): ErrorRequestHandler {
  return (err, req, res, _next) => {
    if (err instanceof ApiError) {
      res.status(err.status).json(fail(err.code, err.message, err.details));
      return;
    }
    // Malformed JSON bodies from express.json()
    if (err?.type === "entity.parse.failed") {
      res.status(400).json(fail("bad_json", "Request body is not valid JSON"));
      return;
    }
    if (err?.type === "entity.too.large") {
      res.status(413).json(fail("too_large", "Request body is too large"));
      return;
    }
    logger.error({ err, path: req.path }, "unhandled error");
    Sentry.captureException(err);
    res.status(500).json(fail("internal", "Something went wrong on our side"));
  };
}
