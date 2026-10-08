import { describe, expect, it } from "vitest";

import { computeWeeklyProgress } from "./weekly-progress";

const now = new Date("2026-10-08T12:00:00Z");
const daysAgo = (days: number) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000);

describe("computeWeeklyProgress", () => {
  it("returns 8 empty weeks without any review", () => {
    const weeks = computeWeeklyProgress([], now);
    expect(weeks).toHaveLength(8);
    expect(weeks.every((week) => week.mastered === 0 && week.reviews === 0)).toBe(true);
    expect(weeks[7].weekEnd).toBe(now.toISOString());
  });

  it("counts a card as mastered from the review that gave it a 21-day interval", () => {
    const weeks = computeWeeklyProgress(
      [
        { cardId: "a", interval: 6, reviewedAt: daysAgo(40) },
        { cardId: "a", interval: 21, reviewedAt: daysAgo(20) },
        { cardId: "b", interval: 30, reviewedAt: daysAgo(3) },
      ],
      now,
    );

    expect(weeks.map((week) => week.mastered)).toEqual([0, 0, 0, 0, 0, 1, 1, 2]);
    expect(weeks.map((week) => week.reviews)).toEqual([0, 0, 1, 0, 0, 1, 0, 1]);
  });

  it("drops a mastered card again after a failed review", () => {
    const weeks = computeWeeklyProgress(
      [
        { cardId: "a", interval: 25, reviewedAt: daysAgo(30) },
        { cardId: "a", interval: 1, reviewedAt: daysAgo(2) },
      ],
      now,
    );

    expect(weeks[6].mastered).toBe(1);
    expect(weeks[7].mastered).toBe(0);
  });

  it("keeps reviews older than the window in the starting count", () => {
    const weeks = computeWeeklyProgress([{ cardId: "a", interval: 40, reviewedAt: daysAgo(200) }], now);
    expect(weeks[0]).toMatchObject({ mastered: 1, reviews: 0 });
  });
});
