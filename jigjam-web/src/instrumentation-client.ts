import * as Sentry from "@sentry/nextjs";
import { initAnalytics } from "@/lib/analytics";

// Runs in the browser before the app hydrates. Both are no-ops until their keys are set.
if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    environment: process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.NODE_ENV,
    tracesSampleRate: 0.1,
  });
}
initAnalytics();

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
