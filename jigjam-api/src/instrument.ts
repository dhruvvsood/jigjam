import * as Sentry from "@sentry/node";

// Loaded first (node --import), so Sentry can patch http/express before they're required.
// Does nothing until SENTRY_DSN is set.
if (process.env.SENTRY_DSN) {
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    environment: process.env.NODE_ENV ?? "development",
    tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1,
  });
}
