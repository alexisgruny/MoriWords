import { describe, expect, it } from "vitest";

import { JLPT_KANJI } from "@/lib/kanji/kanji";
import { OFFICIAL_DECKS, officialDeckCards } from "./official-decks";

describe("decks officiels JLPT", () => {
  it("builds one deck per level, with unique cards that all have a meaning", () => {
    expect(OFFICIAL_DECKS.map((deck) => deck.level)).toEqual(["N5", "N4", "N3", "N2", "N1"]);
    for (const deck of OFFICIAL_DECKS) {
      const cards = officialDeckCards(deck);
      expect(cards.length, deck.id).toBeGreaterThan(100);
      expect(new Set(cards.map((card) => card.lemma)).size, deck.id).toBe(cards.length);
      expect(cards.filter((card) => !card.meaning.trim()).map((card) => card.lemma), deck.id).toEqual([]);
      expect(cards.some((card) => card.kind === "mot") && cards.some((card) => card.kind === "kanji"), deck.id).toBe(true);
    }
  });

  it("covers every kanji taught in the N5 course", () => {
    const lemmas = new Set(officialDeckCards(OFFICIAL_DECKS[0]).map((card) => card.lemma));
    expect(JLPT_KANJI.filter((entry) => entry.level === "N5" && !lemmas.has(entry.kanji)).map((entry) => entry.kanji)).toEqual([]);
  });
});
