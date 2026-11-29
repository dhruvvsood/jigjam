import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

/** Tables from the PRD "Data model (Postgres)" section. Times are timestamptz. */
const ts = (name: string) => timestamp(name, { withTimezone: true });

export const tableStatus = pgEnum("table_status", ["lobby", "playing", "finished", "expired"]);
export const imageSource = pgEnum("image_source", ["upload", "builtin"]);

export type TableSettings = { chatEnabled: boolean };

export const images = pgTable("images", {
  id: uuid("id").primaryKey().defaultRandom(),
  storageKey: text("storage_key").notNull(),
  thumbKey: text("thumb_key").notNull(),
  width: integer("width").notNull(),
  height: integer("height").notNull(),
  source: imageSource("source").notNull(),
  uploaderDeviceId: uuid("uploader_device_id"),
  createdAt: ts("created_at").notNull().defaultNow(),
  deletedAt: ts("deleted_at"),
});

export const gameTables = pgTable(
  "game_tables",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    code: varchar("code", { length: 6 }).notNull(),
    status: tableStatus("status").notNull().default("lobby"),
    // Not a foreign key: players reference tables, and the host row is created right after the table.
    hostPlayerId: uuid("host_player_id"),
    hostKeyHash: varchar("host_key_hash", { length: 64 }).notNull(),
    imageId: uuid("image_id").references(() => images.id, { onDelete: "set null" }),
    pieceTarget: integer("piece_target").notNull().default(100),
    cols: integer("cols").notNull(),
    rows: integer("rows").notNull(),
    seed: integer("seed").notNull(),
    mode: varchar("mode", { length: 24 }).notNull().default("classic"),
    settings: jsonb("settings").$type<TableSettings>().notNull().default({ chatEnabled: true }),
    createdAt: ts("created_at").notNull().defaultNow(),
    startedAt: ts("started_at"),
    finishedAt: ts("finished_at"),
    lastActiveAt: ts("last_active_at").notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("game_tables_code_uq").on(t.code),
    index("game_tables_last_active_idx").on(t.lastActiveAt),
    check("game_tables_grid_ck", sql`${t.cols} > 0 and ${t.rows} > 0`),
  ],
);

export const players = pgTable(
  "players",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tableId: uuid("table_id").notNull().references(() => gameTables.id, { onDelete: "cascade" }),
    deviceId: uuid("device_id").notNull(),
    nickname: varchar("nickname", { length: 16 }).notNull(),
    color: varchar("color", { length: 16 }).notNull(),
    isHost: boolean("is_host").notNull().default(false),
    score: integer("score").notNull().default(0),
    joinedAt: ts("joined_at").notNull().defaultNow(),
    leftAt: ts("left_at"),
    removed: boolean("removed").notNull().default(false),
  },
  // One seat per device per table: reopening the link restores the same player.
  (t) => [uniqueIndex("players_table_device_uq").on(t.tableId, t.deviceId)],
);

export const snapEvents = pgTable(
  "snap_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    tableId: uuid("table_id").notNull().references(() => gameTables.id, { onDelete: "cascade" }),
    playerId: uuid("player_id").notNull().references(() => players.id, { onDelete: "cascade" }),
    pieceId: integer("piece_id").notNull(),
    /** Piece id it snapped to, or "board" for a piece locked into its final spot. */
    target: varchar("target", { length: 16 }).notNull(),
    msSinceStart: integer("ms_since_start").notNull(),
    createdAt: ts("created_at").notNull().defaultNow(),
  },
  (t) => [index("snap_events_table_idx").on(t.tableId, t.msSinceStart)],
);

export type LeaderboardEntry = { playerId: string; nickname: string; color: string; score: number };

export const results = pgTable(
  "results",
  {
    tableId: uuid("table_id").primaryKey().references(() => gameTables.id, { onDelete: "cascade" }),
    slug: varchar("slug", { length: 16 }).notNull(),
    durationMs: integer("duration_ms").notNull(),
    pieceCount: integer("piece_count").notNull(),
    leaderboard: jsonb("leaderboard").$type<LeaderboardEntry[]>().notNull(),
    lastPiecePlayerId: uuid("last_piece_player_id"),
    thumbKey: text("thumb_key"),
    createdAt: ts("created_at").notNull().defaultNow(),
    expiresAt: ts("expires_at").notNull(),
  },
  (t) => [uniqueIndex("results_slug_uq").on(t.slug), index("results_expires_idx").on(t.expiresAt)],
);

/** Latest in-memory board state, saved every 10 s and on finish (one row per table). */
export const gameStateSnapshots = pgTable("game_state_snapshots", {
  tableId: uuid("table_id").primaryKey().references(() => gameTables.id, { onDelete: "cascade" }),
  state: jsonb("state").notNull(),
  savedAt: ts("saved_at").notNull().defaultNow(),
});
