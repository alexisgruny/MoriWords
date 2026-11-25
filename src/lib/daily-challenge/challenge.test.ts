import { describe, expect, it } from "vitest";

import { buildChallenge } from "./challenge";
import { CHALLENGE_SIZE, FIRST_CHALLENGE_DAY, challengeStreak, longestRun, shareText } from "./challenge-share";

const day = FIRST_CHALLENGE_DAY + 3;

describe("buildChallenge", () => {
  it("gives the same 10 questions for a given day, and others the next day", () => {
    const today = buildChallenge(day);
    expect(today).toHaveLength(CHALLENGE_SIZE);
    expect(buildChallenge(day)).toEqual(today);
    expect(buildChallenge(day + 1).map((item) => item.fr)).not.toEqual(today.map((item) => item.fr));
  });

  it("goes from beginner to N3, with 4 distinct choices containing the answer", () => {
    const items = buildChallenge(day);
    expect(items.map((item) => item.level)).toEqual([
      "Débutant",
      "Débutant",
      "N5",
      "N5",
      "N5",
      "N4",
      "N4",
      "N4",
      "N3",
      "N3",
    ]);
    for (const item of items) {
      expect(item.choices).toContain(item.answer);
      expect(new Set(item.choices).size).toBe(4);
    }
    expect(new Set(items.map((item) => item.fr)).size).toBe(CHALLENGE_SIZE);
  });
});

describe("shareText", () => {
  it("numbers the challenge and draws one square per answer", () => {
    const text = shareText(FIRST_CHALLENGE_DAY, [true, true, false]);
    expect(text).toContain("n°1");
    expect(text).toContain("2/3");
    expect(text).toContain("🟩🟩🟥");
  });
});

describe("streaks", () => {
  it("keeps the streak until midnight and finds the longest run", () => {
    expect(challengeStreak([10, 11, 12], 12)).toBe(3);
    expect(challengeStreak([10, 11, 12], 13)).toBe(3);
    expect(challengeStreak([10, 11, 12], 14)).toBe(0);
    expect(longestRun([1, 2, 3, 7, 8, 3])).toBe(3);
  });
});
