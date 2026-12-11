import { describe, expect, it } from "vitest";

import { meaningsOverlap, pickDistinctMeanings } from "@/lib/decks/card-utils";
import { quizLures } from "@/lib/decks/quiz-lures";

import { JLPT_KANJI } from "./kanji";
import { kanjiWords } from "./kanji-pages";
import { lookalikesOf, rankedKanjiLures } from "./similar";

const entryOf = (kanji: string) => JLPT_KANJI.find((entry) => entry.kanji === kanji)!;

describe("rankedKanjiLures", () => {
  it("only lists kanji of the dataset as lookalikes", () => {
    const source = lookalikesOf("待").map((entry) => entry.kanji);
    expect(source).toEqual(expect.arrayContaining(["持", "特"]));
    expect(source).not.toContain("待");
  });

  it("puts lookalikes first, then kanji of the same level", () => {
    const entry = entryOf("待");
    const lookalikes = new Set(lookalikesOf("待").map((other) => other.kanji));
    const ranked = rankedKanjiLures(entry);
    expect(ranked.slice(0, lookalikes.size).every((other) => lookalikes.has(other.kanji))).toBe(true);
    expect(ranked.slice(lookalikes.size).every((other) => other.level === entry.level)).toBe(true);
    expect(new Set(ranked.map((other) => other.kanji)).size).toBe(ranked.length);
    expect(ranked.map((other) => other.kanji)).not.toContain("待");
  });

  it("still finds lures for a kanji without lookalike", () => {
    const lonely = JLPT_KANJI.find((entry) => lookalikesOf(entry.kanji).length === 0)!;
    expect(rankedKanjiLures(lonely).length).toBeGreaterThanOrEqual(3);
  });
});

describe("quizLures", () => {
  it("gives a kanji card the meanings of kanji that look like it", () => {
    const entry = entryOf("末");
    const lookalikes = lookalikesOf("末").map((other) => other.meaning);
    const lures = quizLures("末", entry.meaning);
    expect(lures).toHaveLength(3);
    expect(lures.filter((lure) => lookalikes.includes(lure)).length).toBeGreaterThan(0);
    expect(lures).not.toContain(entry.meaning);
  });

  it("gives a word the meanings of words sharing a kanji", () => {
    const sharing = kanjiWords("学", 30).map((word) => word.meaning);
    const lures = quizLures("学校", "école");
    expect(lures).toHaveLength(3);
    expect(lures.some((lure) => sharing.includes(lure))).toBe(true);
  });

  it("returns nothing for a word unknown to every list", () => {
    expect(quizLures("ぱぴぷ", "inconnu")).toEqual([]);
  });
});

describe("meanings in a QCM", () => {
  it("treats meanings sharing a word as overlapping", () => {
    expect(meaningsOverlap("voir, regarder", "Regarder")).toBe(true);
    expect(meaningsOverlap("voir", "voiture")).toBe(false);
  });

  it("never offers two answers that could both be right", () => {
    expect(pickDistinctMeanings(["regarder", "manger", "manger, repas", "boire", "lire"], "voir, regarder", 3)).toEqual(
      ["manger", "boire", "lire"],
    );
  });
});
