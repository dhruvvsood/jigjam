import { createServer, type Server as HttpServer } from "node:http";
import type { AddressInfo } from "node:net";
import { io as connect, type Socket as ClientSocket } from "socket.io-client";
import { createSocketServer, type Handlers } from "../src/modules/game/socket.js";
import { createLogger } from "../src/shared/logger.js";

const logger = createLogger("silent", false);
const deviceId = "6f1c1f5e-0a3b-4c7e-9d2a-1b2c3d4e5f60";
let http: HttpServer;
let url: string;
let handlers: Handlers;
const clients: ClientSocket[] = [];

beforeEach(async () => {
  handlers = {};
  http = createServer();
  createSocketServer(http, { origins: ["http://localhost:3000"], logger, handlers: new Proxy({}, { get: (_t, k) => handlers[k as keyof Handlers] }) });
  await new Promise<void>((r) => http.listen(0, r));
  url = `http://localhost:${(http.address() as AddressInfo).port}`;
});
afterEach(async () => {
  clients.splice(0).forEach((c) => c.disconnect());
  await new Promise((r) => http.close(r));
});

function client(auth: object = { deviceId }) {
  const c = connect(url, { auth, transports: ["websocket"], reconnection: false });
  clients.push(c);
  return c;
}
const nextError = (c: ClientSocket) => new Promise<{ code: string; event: string }>((r) => c.once("error", r));

describe("socket server", () => {
  it("refuses connections without a deviceId", async () => {
    const err = await new Promise<Error>((r) => client({}).once("connect_error", r));
    expect(err.message).toBe("missing_device_id");
  });

  it("accepts a connection with a deviceId", async () => {
    const c = client();
    await new Promise<void>((r) => c.once("connect", () => r()));
    expect(c.connected).toBe(true);
  });

  it("rejects unknown events and invalid payloads", async () => {
    const c = client();
    c.emit("hack", {});
    expect(await nextError(c)).toEqual({ code: "unknown_event", event: "hack" });
    c.emit("cursor", { x: "1" });
    expect(await nextError(c)).toEqual({ code: "invalid_payload", event: "cursor" });
  });

  it("passes the parsed payload to the handler", async () => {
    const got = new Promise((r) => (handlers.join = (_s, p) => r(p)));
    client().emit("join", { code: "pq4-82x", deviceId, nickname: "  Riya " });
    expect(await got).toEqual({ code: "PQ482X", deviceId, nickname: "Riya" });
  });

  it("says when an event has no handler yet", async () => {
    const c = client();
    c.emit("start", {});
    expect(await nextError(c)).toEqual({ code: "not_implemented", event: "start" });
  });

  it("drops cursor updates beyond 15 per second", async () => {
    let count = 0;
    handlers.cursor = () => void count++;
    const c = client();
    await new Promise<void>((r) => c.once("connect", () => r()));
    for (let i = 0; i < 40; i++) c.emit("cursor", { x: i, y: i });
    await new Promise((r) => setTimeout(r, 150));
    expect(count).toBeGreaterThanOrEqual(15);
    expect(count).toBeLessThanOrEqual(17);
  });
});
