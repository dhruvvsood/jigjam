import { z } from "zod";
import { isValidCode, normalizeCode } from "../../shared/tableCode.js";

/** The 8 piece-count presets from the PRD. 100 is the default. */
export const PIECE_TARGETS = [24, 48, 100, 150, 200, 300, 500, 1000] as const;
export const DEFAULT_PIECE_TARGET = 100;
export const MAX_PLAYERS = 8;

export const tableCodeSchema = z
  .string()
  .transform(normalizeCode)
  .refine(isValidCode, "Codes are 6 letters or numbers, like PQ4-82X");

export const createTableBody = z.object({
  imageId: z.string().uuid(),
  pieceTarget: z
    .number()
    .int()
    .refine((n) => (PIECE_TARGETS as readonly number[]).includes(n), "Pick one of the piece-count presets")
    .default(DEFAULT_PIECE_TARGET),
});
export type CreateTableBody = z.infer<typeof createTableBody>;

export const nicknameSchema = z.string().trim().min(1).max(16);
