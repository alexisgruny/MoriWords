import { z } from "zod";

import type { LevelStatus } from "@/lib/exams/attempts";
import type { ExamQuestion } from "@/lib/exams/types";
import { GRAMMAR_LEVELS } from "@/lib/grammar/points";

// Schémas des réponses des routes /api/exams, alignés sur les types du serveur.

const examCategorySchema = z.enum(["kanji-sens", "kanji-lecture", "vocabulaire", "grammaire", "conjugaison"]);

const examQuestionSchema: z.ZodType<ExamQuestion> = z.looseObject({
  category: examCategorySchema,
  prompt: z.string(),
  subject: z.string().optional(),
  sentence: z.string().optional(),
  choices: z.array(z.string()),
  choicesLang: z.enum(["ja", "fr"]),
});

const levelStatusSchema: z.ZodType<LevelStatus> = z.looseObject({
  level: z.enum(GRAMMAR_LEVELS),
  passed: z.boolean(),
  bestScore: z.number().nullable(),
  total: z.number().nullable(),
  inProgress: z.boolean(),
  retryAt: z.string().nullable(),
  parts: z.array(
    z.looseObject({
      id: z.string(),
      title: z.string(),
      lessonCount: z.number(),
      passed: z.boolean(),
      bestScore: z.number().nullable(),
      total: z.number().nullable(),
      inProgress: z.boolean(),
    }),
  ),
});

// GET /api/exams
export const examStatusesResponseSchema = z.looseObject({ levels: z.array(levelStatusSchema) });

// POST /api/exams
export const startedExamResponseSchema = z.looseObject({
  attemptId: z.string(),
  questions: z.array(examQuestionSchema),
});

// POST /api/exams/[attemptId]
export const gradedExamResponseSchema = z.looseObject({
  answers: z.array(z.number()),
  score: z.number(),
  total: z.number(),
  passed: z.boolean(),
  byCategory: z.partialRecord(examCategorySchema, z.object({ correct: z.number(), total: z.number() })),
});
