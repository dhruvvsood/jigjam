import posthog from "posthog-js";
import { config } from "./config";

/** Table codes must never reach analytics (PRD → Privacy): /t/PQ482X → /t/:code */
export function scrubUrl(url: string): string {
  return url.replace(/\/t\/[A-Za-z0-9-]{4,12}/g, "/t/:code").replace(/\/r\/[A-Za-z0-9_-]+/g, "/r/:slug");
}

let ready = false;

/** Starts PostHog once, in the browser, only when a key is configured. */
export function initAnalytics() {
  if (ready || typeof window === "undefined" || !config.posthogKey) return;
  posthog.init(config.posthogKey, {
    api_host: config.posthogHost,
    person_profiles: "never",
    autocapture: false,
    capture_pageview: "history_change",
    disable_session_recording: true,
    persistence: "localStorage",
    before_send: (event) => {
      if (!event) return event;
      for (const k of ["$current_url", "$pathname", "$referrer", "$initial_current_url"]) {
        const v = event.properties?.[k];
        if (typeof v === "string") event.properties[k] = scrubUrl(v);
      }
      return event;
    },
  });
  ready = true;
}

/** Event names from the PRD analytics table. Extend as features land. */
export type AnalyticsEvent =
  | "landing_viewed"
  | "create_started"
  | "table_created"
  | "invite_copied"
  | "invite_shared"
  | "player_joined"
  | "game_started"
  | "game_finished"
  | "share_completed"
  | "play_again";

export function track(event: AnalyticsEvent, props?: Record<string, string | number | boolean>) {
  if (!ready) return;
  posthog.capture(event, props);
}
