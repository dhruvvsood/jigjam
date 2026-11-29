import { migrate } from "drizzle-orm/node-postgres/migrator";
import { eq, sql } from "drizzle-orm";
import { createDb } from "../src/db/client.js";
import { gameTables, players, snapEvents } from "../src/db/schema.js";
import { generateTableCode } from "../src/shared/tableCode.js";
import { hashHostKey, generateHostKey } from "../src/shared/hostKey.js";

/** Runs against a real Postgres when TEST_DATABASE_URL is set (CI and local Docker). */
const url = process.env.TEST_DATABASE_URL;
const d = url ? describe : describe.skip;

d("database schema", () => {
  const conn = createDb(url ?? "");
  const { db } = conn;

  beforeAll(async () => {
    await db.execute(sql`drop schema if exists public cascade; drop schema if exists drizzle cascade; create schema public;`);
    await migrate(db, { migrationsFolder: "drizzle" });
  });
  afterAll(() => conn.close());

  const newTable = (code = generateTableCode()) =>
    db.insert(gameTables).values({ code, hostKeyHash: hashHostKey(generateHostKey()), cols: 10, rows: 10, seed: 42 }).returning();

  it("creates a table in the lobby with v1 defaults", async () => {
    const [t] = await newTable();
    expect(t).toMatchObject({ status: "lobby", pieceTarget: 100, mode: "classic", settings: { chatEnabled: true } });
  });

  it("keeps table codes unique", async () => {
    await newTable("ABCDEF");
    await expect(newTable("ABCDEF")).rejects.toThrow();
  });

  it("gives each device one seat per table", async () => {
    const [t] = await newTable();
    const seat = { tableId: t!.id, deviceId: "6f1c1f5e-0a3b-4c7e-9d2a-1b2c3d4e5f60", nickname: "Riya", color: "mustard" };
    await db.insert(players).values(seat);
    await expect(db.insert(players).values(seat)).rejects.toThrow();
  });

  it("deletes players and snap events with their table", async () => {
    const [t] = await newTable();
    const [p] = await db.insert(players).values({ tableId: t!.id, deviceId: crypto.randomUUID(), nickname: "Kabir", color: "blue" }).returning();
    await db.insert(snapEvents).values({ tableId: t!.id, playerId: p!.id, pieceId: 3, target: "4", msSinceStart: 1200 });
    await db.delete(gameTables).where(eq(gameTables.id, t!.id));
    expect(await db.select().from(players).where(eq(players.tableId, t!.id))).toHaveLength(0);
    expect(await db.select().from(snapEvents).where(eq(snapEvents.tableId, t!.id))).toHaveLength(0);
  });

  it("refuses an empty grid", async () => {
    await expect(
      db.insert(gameTables).values({ code: generateTableCode(), hostKeyHash: "x".repeat(64), cols: 0, rows: 5, seed: 1 }),
    ).rejects.toThrow();
  });
});
