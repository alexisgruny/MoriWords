import { describe, expect, it } from "vitest";

import { EMPTY_STATE } from "./achievements";
import { mergeAchievements, mergeRecords, parseStoredProgress, progressSchema } from "./merge";

const withStats = (stats: Partial<typeof EMPTY_STATE.stats>, unlocked: Record<string, string> = {}) => ({
  stats: { ...EMPTY_STATE.stats, ...stats },
  unlocked,
});

describe("mergeAchievements", () => {
  it("keeps the best of both copies", () => {
    const phone = withStats(
      { correct: 40, bestCombo: 12, lessons: ["a", "b"] },
      { "premier-pas": "2026-10-01T00:00:00.000Z" },
    );
    const laptop = withStats(
      { correct: 90, bestCombo: 4, lessons: ["b", "c"] },
      { "premier-pas": "2026-09-01T00:00:00.000Z" },
    );
    const merged = mergeAchievements(phone, laptop);
    expect(merged.stats).toMatchObject({ correct: 90, bestCombo: 12, lessons: ["a", "b", "c"] });
    expect(merged.unlocked["premier-pas"]).toBe("2026-09-01T00:00:00.000Z");
    expect(merged.unlocked["combo-10"]).toBeDefined();
  });

  it("unlocks a milestone reached only once the lists are joined", () => {
    const now = new Date("2026-10-13T10:00:00.000Z");
    const a = withStats({ lessons: ["1", "2", "3", "4", "5"] });
    const b = withStats({ lessons: ["6", "7", "8", "9", "10"] });
    expect(mergeAchievements(a, b, now).unlocked["dix-lecons"]).toBe(now.toISOString());
  });
});

describe("mergeRecords", () => {
  it("keeps the best score, lower being better for memory", () => {
    expect(mergeRecords({ chrono: 12, memory: 20 }, { chrono: 15, memory: 18, shiritori: 4 })).toEqual({
      chrono: 15,
      memory: 18,
      shiritori: 4,
    });
  });
});

describe("progressSchema", () => {
  it("rejects unknown achievements and oversized lists", () => {
    const valid = { achievements: EMPTY_STATE, records: { chrono: 3 } };
    expect(progressSchema.safeParse(valid).success).toBe(true);
    expect(
      progressSchema.safeParse({ ...valid, achievements: { ...EMPTY_STATE, unlocked: { pirate: "x" } } }).success,
    ).toBe(false);
    const huge = withStats({ lessons: Array.from({ length: 600 }, (_, i) => `l${i}`) });
    expect(progressSchema.safeParse({ ...valid, achievements: huge }).success).toBe(false);
  });

  it("accepts a copy saved before the review fields existed", () => {
    const { reviewDays, cardsReviewed, ...older } = EMPTY_STATE.stats;
    void reviewDays;
    void cardsReviewed;
    const parsed = progressSchema.safeParse({ achievements: { stats: older, unlocked: {} }, records: {} });
    expect(parsed.success && parsed.data.achievements.stats.reviewDays).toEqual([]);
  });

  it("falls back to an empty copy when the stored JSON is broken", () => {
    expect(parseStoredProgress(null, "oops")).toEqual({ achievements: EMPTY_STATE, records: {} });
  });
});
