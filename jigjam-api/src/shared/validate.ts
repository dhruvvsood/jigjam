import type { RequestHandler } from "express";
import type { z } from "zod";
import { ApiError } from "./ApiError.js";

type Part = "body" | "params" | "query";

/**
 * Express middleware: parse `req[part]` with a Zod schema, or answer 400 listing the issues.
 * The parsed body replaces `req.body`; parsed params/query go to `res.locals.validated[part]`
 * (Express 5 makes `req.query` read-only).
 */
export function validate(schema: z.ZodType, part: Part = "body"): RequestHandler {
  return (req, res, next) => {
    const parsed = schema.safeParse(req[part]);
    if (!parsed.success) {
      next(
        ApiError.badRequest(
          "Some fields are missing or invalid",
          parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
        ),
      );
      return;
    }
    if (part === "body") req.body = parsed.data;
    else {
      res.locals.validated ??= {};
      res.locals.validated[part] = parsed.data;
    }
    next();
  };
}
