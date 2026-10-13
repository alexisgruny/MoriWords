import { describe, expect, it } from "vitest";

import { ACHIEVEMENTS, EMPTY_STATE, applyEvent, comboMessage, parseState } from "./achievements";

const ids = (list: { id: string }[]) => list.map((achievement) => achievement.id);

describe("applyEvent", () => {
  it("unlocks the first answer and combo milestones once", () => {
    let state = EMPTY_STATE;
    const unlocked: string[] = [];
    for (let combo = 1; combo <= 5; combo++) {
      const result = applyEvent(state, { type: "answer", correct: true, combo });
      state = result.state;
      unlocked.push(...ids(result.newlyUnlocked));
    }
    expect(unlocked).toEqual(["premier-pas", "combo-5"]);
    expect(state.stats).toMatchObject({ correct: 5, bestCombo: 5 });
    expect(ids(applyEvent(state, { type: "answer", correct: true, combo: 1 }).newlyUnlocked)).toEqual([]);
  });

  it("ignores wrong answers and counts each lesson and game only once", () => {
    let { state } = applyEvent(EMPTY_STATE, { type: "answer", correct: false, combo: 0 });
    expect(state.stats.correct).toBe(0);
    state = applyEvent(state, { type: "lesson-completed", lessonId: "particules" }).state;
    state = applyEvent(state, { type: "lesson-completed", lessonId: "particules" }).state;
    state = applyEvent(state, { type: "game-finished", game: "memory", record: true }).state;
    state = applyEvent(state, { type: "game-finished", game: "memory", record: false }).state;
    expect(state.stats).toMatchObject({ lessons: ["particules"], games: ["memory"], records: 1 });
    expect(Object.keys(state.unlocked).sort()).toEqual(["premier-jeu", "premiere-lecon", "record"]);
  });

  it("counts review sessions once per day and adds the reviewed cards", () => {
    let { state } = applyEvent(EMPTY_STATE, { type: "review-session", day: 100, cards: 60 });
    state = applyEvent(state, { type: "review-session", day: 100, cards: 50 }).state;
    expect(state.stats).toMatchObject({ reviewDays: [100], cardsReviewed: 110 });
    expect(Object.keys(state.unlocked).sort()).toEqual(["cent-cartes", "premiere-revision"]);
  });

  it("has unique ids and reachable goals", () => {
    expect(new Set(ids(ACHIEVEMENTS)).size).toBe(ACHIEVEMENTS.length);
    for (const achievement of ACHIEVEMENTS) expect(achievement.goal).toBeGreaterThan(0);
  });
});

describe("parseState", () => {
  it("survives missing, broken or partial storage", () => {
    expect(parseState(null)).toEqual(EMPTY_STATE);
    expect(parseState("{oops")).toEqual(EMPTY_STATE);
    expect(parseState('{"stats":{"correct":4}}').stats).toMatchObject({ correct: 4, lessons: [] });
  });
});

describe("comboMessage", () => {
  it("only speaks at milestones", () => {
    expect(comboMessage(2)).toBeNull();
    expect(comboMessage(5)).toBe("En rythme !");
    expect(comboMessage(20)).toContain("20");
  });
});
