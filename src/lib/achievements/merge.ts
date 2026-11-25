import { z } from "zod";

import { ACHIEVEMENTS, type AchievementState, EMPTY_STATE } from "@/lib/achievements/achievements";

// Fusion de deux copies de la progression ludique (navigateur et compte) :
// on garde toujours le meilleur des deux, pour ne rien perdre en changeant
// d'appareil. Listes unies, compteurs au maximum, succès débloqués à la date
// la plus ancienne, records au meilleur score.

export type GameRecords = Record<string, number>;

// Jeux où un score plus bas est meilleur (le memory compte les coups).
export const LOWER_IS_BETTER = new Set(["memory"]);

const union = <T>(a: T[], b: T[]) => [...new Set([...a, ...b])];

export function mergeAchievements(a: AchievementState, b: AchievementState, now: Date = new Date()): AchievementState {
  const stats = {
    correct: Math.max(a.stats.correct, b.stats.correct),
    bestCombo: Math.max(a.stats.bestCombo, b.stats.bestCombo),
    perfectQuizzes: Math.max(a.stats.perfectQuizzes, b.stats.perfectQuizzes),
    lessons: union(a.stats.lessons, b.stats.lessons),
    games: union(a.stats.games, b.stats.games),
    records: Math.max(a.stats.records, b.stats.records),
    challengeDays: union(a.stats.challengeDays, b.stats.challengeDays).sort((x, y) => x - y),
    perfectChallenges: Math.max(a.stats.perfectChallenges, b.stats.perfectChallenges),
    reviewDays: union(a.stats.reviewDays, b.stats.reviewDays).sort((x, y) => x - y),
    cardsReviewed: Math.max(a.stats.cardsReviewed, b.stats.cardsReviewed),
    examsPassed: union(a.stats.examsPassed, b.stats.examsPassed),
  };
  const unlocked: Record<string, string> = {};
  for (const id of union(Object.keys(a.unlocked), Object.keys(b.unlocked))) {
    const dates = [a.unlocked[id], b.unlocked[id]].filter((date): date is string => typeof date === "string").sort();
    unlocked[id] = dates[0];
  }
  // Les listes unies peuvent atteindre un nouveau palier (10 leçons, 7 jours…).
  for (const achievement of ACHIEVEMENTS) {
    if (!unlocked[achievement.id] && achievement.progress(stats) >= achievement.goal)
      unlocked[achievement.id] = now.toISOString();
  }
  return { stats, unlocked };
}

export function mergeRecords(a: GameRecords, b: GameRecords): GameRecords {
  const merged: GameRecords = { ...a };
  for (const [game, score] of Object.entries(b)) {
    const current = merged[game];
    merged[game] =
      current === undefined ? score : LOWER_IS_BETTER.has(game) ? Math.min(current, score) : Math.max(current, score);
  }
  return merged;
}

// Validation de ce que le navigateur envoie : bornes larges mais finies,
// pour qu'un client trafiqué ne puisse pas remplir la base.
const count = z.number().int().min(0).max(10_000_000);
const shortText = z.string().min(1).max(60);
const KNOWN_IDS = new Set(ACHIEVEMENTS.map((achievement) => achievement.id));

export const progressSchema = z.object({
  achievements: z.object({
    stats: z.object({
      correct: count,
      bestCombo: count,
      perfectQuizzes: count,
      lessons: z.array(shortText).max(500),
      games: z.array(shortText).max(30),
      records: count,
      challengeDays: z.array(z.number().int().min(0).max(100_000)).max(5_000),
      perfectChallenges: count,
      // Champs ajoutés après coup : absents des copies plus anciennes.
      reviewDays: z.array(z.number().int().min(0).max(100_000)).max(5_000).default([]),
      cardsReviewed: count.default(0),
      examsPassed: z
        .array(z.string().regex(/^N[1-5]$/))
        .max(5)
        .default([]),
    }),
    unlocked: z
      .record(z.string().max(40), z.string().max(40))
      .refine((value) => Object.keys(value).every((id) => KNOWN_IDS.has(id)), "Succès inconnu."),
  }),
  records: z
    .record(z.string().max(30), z.number().finite().min(0).max(1_000_000))
    .refine((value) => Object.keys(value).length <= 30),
});

export type SyncedProgress = z.infer<typeof progressSchema>;

// Relit une copie stockée en base (JSON) en tolérant une forme ancienne.
export function parseStoredProgress(achievements: unknown, records: unknown): SyncedProgress {
  const parsed = progressSchema.safeParse({ achievements, records });
  return parsed.success ? parsed.data : { achievements: EMPTY_STATE, records: {} };
}
