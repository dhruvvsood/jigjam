import { createServer } from "node:http";
import { loadEnv } from "./config/env.js";
import { createLogger } from "./shared/logger.js";
import { createApp } from "./app.js";
import { createSocketServer } from "./modules/game/socket.js";
import { createDb } from "./db/client.js";

const env = loadEnv();
const logger = createLogger(env.LOG_LEVEL, env.NODE_ENV === "development");
const db = createDb(env.DATABASE_URL);

const app = createApp({ env, logger, checkDb: db.ping });
const http = createServer(app);
const io = createSocketServer(http, { origins: env.WEB_ORIGINS, logger });

http.listen(env.PORT, () => logger.info(`jigjam-api listening on http://localhost:${env.PORT}`));

async function shutdown(signal: string) {
  logger.info({ signal }, "shutting down");
  // M2: save a snapshot of every running table before closing.
  await io.close();
  await db.close();
  process.exit(0);
}
process.on("SIGTERM", () => void shutdown("SIGTERM"));
process.on("SIGINT", () => void shutdown("SIGINT"));
