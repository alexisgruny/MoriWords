import { describe, expect, it } from "vitest";

import { NEW_CARDS_PER_DAY, isLearningCard, limitNewCards } from "./new-cards";

describe("limitNewCards", () => {
  const cards = [
    { id: "a", isNew: false },
    { id: "b", isNew: true },
    { id: "c", isNew: true },
    { id: "d", isNew: false },
    { id: "e", isNew: true },
  ];

  it("keeps every card already seen and only the first allowed new ones", () => {
    expect(limitNewCards(cards, (card) => card.isNew, 2).map((card) => card.id)).toEqual(["a", "b", "c", "d"]);
  });

  it("keeps no new card once the daily quota is used", () => {
    expect(limitNewCards(cards, (card) => card.isNew, 0).map((card) => card.id)).toEqual(["a", "d"]);
    expect(limitNewCards(cards, (card) => card.isNew, -3).map((card) => card.id)).toEqual(["a", "d"]);
  });

  it("allows a sensible number of new words per day", () => {
    expect(NEW_CARDS_PER_DAY).toBeGreaterThanOrEqual(5);
    expect(NEW_CARDS_PER_DAY).toBeLessThanOrEqual(20);
  });
});

describe("isLearningCard", () => {
  it("asks a multiple choice question until two right answers in a row", () => {
    expect(isLearningCard({ repetitions: 0, meaning: "manger" })).toBe(true);
    expect(isLearningCard({ repetitions: 1, meaning: "manger" })).toBe(true);
    expect(isLearningCard({ repetitions: 2, meaning: "manger" })).toBe(false);
  });

  it("falls back to recall when the card has no meaning to choose from", () => {
    expect(isLearningCard({ repetitions: 0, meaning: null })).toBe(false);
  });
});
