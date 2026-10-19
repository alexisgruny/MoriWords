import { describe, expect, it } from "vitest";

import { GAME_WORDS } from "./words";
import { buildWordSearch, cellsBetween, findWord, kanaOf } from "./word-search";

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
}

describe("mots mêlés", () => {
  it("hides several words, each readable along its cells, in a full grid", () => {
    for (const seed of [1, 2, 3, 4, 5]) {
      const search = buildWordSearch(GAME_WORDS, seeded(seed));
      expect(search.words.length, `graine ${seed}`).toBeGreaterThanOrEqual(5);
      expect(search.grid.flat().every((kana) => kana.length === 1)).toBe(true);
      for (const placed of search.words) {
        expect(placed.cells.map(([r, c]) => search.grid[r][c]).join("")).toBe(kanaOf(placed.word).join(""));
      }
      expect(new Set(search.words.map((placed) => placed.word.fr)).size).toBe(search.words.length);
    }
  });

  it("recognises a word selected in either direction, and nothing off a straight line", () => {
    const search = buildWordSearch(GAME_WORDS, seeded(7));
    const placed = search.words[0];
    const first = placed.cells[0];
    const last = placed.cells[placed.cells.length - 1];
    expect(findWord(search, cellsBetween(first, last)!)).toBe(placed);
    expect(findWord(search, cellsBetween(last, first)!)).toBe(placed);
    expect(cellsBetween([0, 0], [1, 2])).toBeNull();
    expect(cellsBetween([2, 2], [0, 0])).toEqual([
      [2, 2],
      [1, 1],
      [0, 0],
    ]);
  });
});
