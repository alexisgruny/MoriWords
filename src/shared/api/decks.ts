import { z } from "zod";

import type { DeckCard, DeckSummary } from "@/types/shared";

// Schémas des réponses des routes /api/decks, alignés sur les types partagés.
// looseObject : les champs en plus (userId, createdAt…) sont gardés, comme
// avant la validation.

const deckCardSchema: z.ZodType<DeckCard> = z.looseObject({
  id: z.string(),
  lemma: z.string(),
  reading: z.string().nullish(),
  meaning: z.string().nullish(),
  dueAt: z.string().nullish(),
  repetitions: z.number().optional(),
  _count: z.object({ reviewLogs: z.number() }).optional(),
  written: z.string().nullish(),
});

export const deckSummarySchema: z.ZodType<DeckSummary> = z.looseObject({
  id: z.string(),
  name: z.string(),
  description: z.string().nullish(),
  officialId: z.string().nullish(),
  cards: z.array(deckCardSchema),
});

// GET /api/decks
export const deckListResponseSchema = z.object({ decks: z.array(deckSummarySchema) });

// POST /api/decks
export const createdDeckResponseSchema = z.object({ deck: deckSummarySchema });
