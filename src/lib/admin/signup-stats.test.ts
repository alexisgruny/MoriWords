import { describe, expect, it } from "vitest";

import { SIGNUP_WINDOW_DAYS, computeSignupStats } from "./signup-stats";

const now = new Date("2026-10-20T12:00:00Z");

describe("computeSignupStats", () => {
  it("counts signups per day over the window, empty days included", () => {
    const stats = computeSignupStats(
      [
        { id: "a", createdAt: new Date("2026-10-20T08:00:00Z"), firstActionAt: null, visitDays: [] },
        { id: "b", createdAt: new Date("2026-10-20T09:00:00Z"), firstActionAt: null, visitDays: [] },
      ],
      now,
    );

    expect(stats.total).toBe(2);
    expect(stats.daily).toHaveLength(SIGNUP_WINDOW_DAYS);
    expect(stats.daily.at(-1)).toEqual({ day: "2026-10-20", signups: 2 });
    expect(stats.daily[0]).toEqual({ day: "2026-09-21", signups: 0 });
  });

  it("only counts a first action within 24 hours as an activation", () => {
    const stats = computeSignupStats(
      [
        {
          id: "a",
          createdAt: new Date("2026-10-10T08:00:00Z"),
          firstActionAt: new Date("2026-10-10T08:05:00Z"),
          visitDays: [],
        },
        {
          id: "b",
          createdAt: new Date("2026-10-10T08:00:00Z"),
          firstActionAt: new Date("2026-10-12T08:00:00Z"),
          visitDays: [],
        },
        { id: "c", createdAt: new Date("2026-10-10T08:00:00Z"), firstActionAt: null, visitDays: [] },
      ],
      now,
    );

    expect(stats.activated).toEqual({ count: 1, eligible: 3 });
  });

  it("only measures returns for accounts old enough", () => {
    const stats = computeSignupStats(
      [
        // Inscrit le 10, revenu le 11 et le 18 (J+8).
        {
          id: "a",
          createdAt: new Date("2026-10-10T08:00:00Z"),
          firstActionAt: null,
          visitDays: ["2026-10-10", "2026-10-11", "2026-10-18"],
        },
        // Inscrit le 10, jamais revenu.
        { id: "b", createdAt: new Date("2026-10-10T08:00:00Z"), firstActionAt: null, visitDays: ["2026-10-10"] },
        // Inscrit le 19, revenu le 20 : trop récent pour J+7.
        { id: "c", createdAt: new Date("2026-10-19T08:00:00Z"), firstActionAt: null, visitDays: ["2026-10-20"] },
        // Inscrit aujourd'hui : ni l'un ni l'autre.
        { id: "d", createdAt: new Date("2026-10-20T08:00:00Z"), firstActionAt: null, visitDays: ["2026-10-20"] },
      ],
      now,
    );

    expect(stats.returnedLaterDay).toEqual({ count: 2, eligible: 3 });
    expect(stats.returnedAfter7Days).toEqual({ count: 1, eligible: 2 });
  });
});
