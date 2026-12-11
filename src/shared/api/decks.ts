import { z } from "zod";

import type { DeckCard, DeckCardWithOccurrences, DeckStats, DeckSummary, DueCard } from "@/types/shared";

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

// GET /api/decks/[deckId] (newLeft : nouveaux mots encore permis aujourd'hui)
export const deckDetailResponseSchema = z.looseObject({
  deck: deckSummarySchema,
  newLeft: z.number().optional(),
});

const deckCardWithOccurrencesSchema: z.ZodType<DeckCardWithOccurrences> = z.looseObject({
  id: z.string(),
  lemma: z.string(),
  reading: z.string().nullish(),
  meaning: z.string().nullish(),
  repetitions: z.number().optional(),
  interval: z.number().optional(),
  easeFactor: z.number().optional(),
  dueAt: z.string().nullish(),
  createdAt: z.string().optional(),
  _count: z.object({ reviewLogs: z.number() }).optional(),
  occurrences: z.array(
    z.looseObject({
      id: z.string(),
      sourceText: z.looseObject({ id: z.string(), title: z.string().nullable(), content: z.string() }).nullable(),
    }),
  ),
  examples: z
    .array(
      z.looseObject({ id: z.string(), japanese: z.string(), reading: z.string().nullable(), translation: z.string() }),
    )
    .optional(),
  context: cardContextSchema.nullish(),
});

// GET /api/decks/[deckId]/cards
export const deckCardsResponseSchema = z.looseObject({ cards: z.array(deckCardWithOccurrencesSchema) });

// GET /api/decks/[deckId]/stats
export const deckStatsSchema: z.ZodType<DeckStats> = z.looseObject({
  totalCards: z.number(),
  dueCards: z.number(),
  totalReviews: z.number(),
  successRate: z.number().nullable(),
  recentReviews: z.array(
    z.looseObject({ id: z.string(), lemma: z.string(), quality: z.number(), reviewedAt: z.string() }),
  ),
});

// GET /api/decks/quiz-lures (secondaire : leurres proches du QCM)
export const quizLuresResponseSchema = z.looseObject({ lures: z.array(z.string()).optional() });

// GET /api/translate/distractors (secondaire : sens de complément du QCM)
export const distractorsResponseSchema = z.looseObject({ translations: z.array(z.string()) });
