import { z } from "zod";

import type { DeckCard, DeckSummary, DueCard } from "@/types/shared";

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

const cardContextSchema = z.object({ ja: z.string(), fr: z.string(), surface: z.string() });

export const dueCardSchema: z.ZodType<DueCard> = z.looseObject({
  id: z.string(),
  deckId: z.string(),
  deck: z.looseObject({ id: z.string(), name: z.string() }),
  context: cardContextSchema.nullish(),
  lemma: z.string(),
  reading: z.string().nullish(),
  meaning: z.string().nullish(),
  repetitions: z.number(),
  interval: z.number(),
  easeFactor: z.number(),
  dueAt: z.string(),
  written: z.string().nullish(),
  lures: z.array(z.string()).optional(),
});

// GET /api/decks/due (distractors : sens d'autres cartes, pièges du QCM)
export const dueCardsResponseSchema = z.looseObject({
  cards: z.array(dueCardSchema),
  distractors: z.array(z.string()).optional(),
});
