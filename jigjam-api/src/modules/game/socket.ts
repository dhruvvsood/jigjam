import type { Server as HttpServer } from "node:http";
import { Server, type Socket } from "socket.io";
import { z } from "zod";
import { TokenBucket } from "../../shared/rateLimit.js";
import type { Logger } from "../../shared/logger.js";
import { clientEvents, eventRates, type ClientEventName } from "./events.js";

export const CONNECTION_RATE = { capacity: 60, perSecond: 60 };

type Handler = (socket: Socket, payload: unknown) => void | Promise<void>;
export type Handlers = Partial<Record<ClientEventName, Handler>>;

const handshake = z.object({ deviceId: z.string().uuid() });

/**
 * Socket.IO server. Every connection must send `auth: { deviceId }`.
 * Every incoming event is rate-limited (connection + per-event) and checked with Zod;
 * bad or extra messages are dropped and answered with an `error` event.
 */
export function createSocketServer(http: HttpServer, opts: { origins: string[]; logger: Logger; handlers?: Handlers }) {
  const io = new Server(http, {
    cors: { origin: opts.origins, credentials: false },
    maxHttpBufferSize: 64 * 1024,
    connectionStateRecovery: { maxDisconnectionDuration: 2 * 60 * 1000 },
  });

  io.use((socket, next) => {
    const parsed = handshake.safeParse(socket.handshake.auth);
    if (!parsed.success) return next(new Error("missing_device_id"));
    socket.data.deviceId = parsed.data.deviceId;
    next();
  });

  io.on("connection", (socket) => {
    const conn = new TokenBucket(CONNECTION_RATE.capacity, CONNECTION_RATE.perSecond);
    const perEvent = new Map<string, TokenBucket>();

    socket.onAny((event: string, payload: unknown) => {
      if (!conn.take()) return; // over 60/s: drop silently, per PRD
      if (!(event in clientEvents)) {
        socket.emit("error", { code: "unknown_event", event });
        return;
      }
      const name = event as ClientEventName;
      const rate = eventRates[name];
      if (rate) {
        let bucket = perEvent.get(name);
        if (!bucket) perEvent.set(name, (bucket = new TokenBucket(rate.capacity, rate.perSecond)));
        if (!bucket.take()) return;
      }
      const parsed = clientEvents[name].safeParse(payload ?? {});
      if (!parsed.success) {
        socket.emit("error", { code: "invalid_payload", event: name });
        return;
      }
      const handler = opts.handlers?.[name];
      if (!handler) {
        socket.emit("error", { code: "not_implemented", event: name });
        return;
      }
      Promise.resolve(handler(socket, parsed.data)).catch((err) => {
        opts.logger.error({ err, event: name }, "socket handler failed");
        socket.emit("error", { code: "internal", event: name });
      });
    });
  });

  return io;
}
