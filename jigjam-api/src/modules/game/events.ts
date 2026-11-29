import { z } from "zod";
import { tableCodeSchema, nicknameSchema } from "../tables/tables.dto.js";

/**
 * Zod schemas for every client → server socket event (PRD "Socket events").
 * M0 wires the validation and rate limiting; the handlers arrive in M2.
 */
const point = { x: z.number().finite(), y: z.number().finite() };

export const clientEvents = {
  join: z.object({ code: tableCodeSchema, deviceId: z.string().uuid(), nickname: nicknameSchema, hostKey: z.string().min(20).max(128).optional() }),
  start: z.object({}).strict(),
  restart: z.object({ newImageId: z.string().uuid().optional() }),
  end: z.object({}).strict(),
  remove: z.object({ playerId: z.string().uuid() }),
  chat_toggle: z.object({ enabled: z.boolean() }),
  grab: z.object({ pieceId: z.number().int().nonnegative() }),
  move: z.object({ groupId: z.number().int().nonnegative(), ...point }),
  drop: z.object({ groupId: z.number().int().nonnegative(), ...point }),
  cursor: z.object(point),
  react: z.object({ emoji: z.string().min(1).max(8) }),
  chat: z.object({ text: z.string().trim().min(1).max(200) }),
} as const;

export type ClientEventName = keyof typeof clientEvents;
export type ClientEvent<K extends ClientEventName> = z.infer<(typeof clientEvents)[K]>;

/** Per-event limits on top of the 60 messages/s connection limit. */
export const eventRates: Partial<Record<ClientEventName, { capacity: number; perSecond: number }>> = {
  move: { capacity: 20, perSecond: 20 },
  cursor: { capacity: 15, perSecond: 15 },
  chat: { capacity: 1, perSecond: 1 },
};
