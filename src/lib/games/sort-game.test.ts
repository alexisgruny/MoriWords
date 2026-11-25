import { describe, expect, it } from "vitest";

import {
  BOARD_SIZE,
  type Board,
  type SortPool,
  type SortWord,
  isIntruder,
  isTrio,
  levelIndexFor,
  multiplierFor,
  pointsFor,
  refill,
  removeTiles,
  shareSortText,
  shuffleBoard,
} from "./sort-game";

const words = (prefix: string, count: number): SortWord[] =>
  Array.from({ length: count }, (_, index) => ({
    written: `${prefix}漢${index}`,
    kana: `${prefix}かな${index}`,
    fr: `${prefix} sens ${index}`,
  }));
const pool: SortPool = {
  N5: words("a", 20),
  N4: words("b", 20),
  N3: words("c", 20),
  N2: words("d", 20),
  N1: words("e", 20),
};

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
}

function fullBoard(seed = 1): Board {
  let id = 0;
  return refill(
    Array.from({ length: BOARD_SIZE }, () => null),
    pool,
    0,
    seeded(seed),
    () => ++id,
  );
}

describe("le grand tri", () => {
  it("fills the board with one whole word and intruders, all texts distinct", () => {
    const board = fullBoard();
    const tiles = board.filter((tile) => tile !== null);
    expect(tiles).toHaveLength(BOARD_SIZE);
    expect(new Set(tiles.filter((tile) => tile.role === "trio").map((tile) => tile.word)).size).toBe(1);
    expect(tiles.filter((tile) => tile.role === "intrus")).toHaveLength(BOARD_SIZE - 3);
    expect(new Set(tiles.map((tile) => tile.text)).size).toBe(BOARD_SIZE);
    for (const tile of tiles) expect(isIntruder(tile, board), tile.text).toBe(tile.role === "intrus");
  });

  it("recognises the three faces of a word, and nothing else", () => {
    const board = fullBoard(2);
    const tiles = board.filter((tile) => tile !== null);
    const word = tiles.find((tile) => tile.role === "trio")!.word;
    const trio = tiles.filter((tile) => tile.word === word);
    expect(isTrio(trio)).toBe(true);
    const intruder = tiles.find((tile) => tile.role === "intrus")!;
    expect(isTrio([trio[0], trio[1], intruder])).toBe(false);
  });

  it("refills only the freed slots, keeping the other tiles in place", () => {
    const board = fullBoard(3);
    const tiles = board.filter((tile) => tile !== null);
    const word = tiles.find((tile) => tile.role === "trio")!.word;
    const removedIds = tiles.filter((tile) => tile.word === word).map((tile) => tile.id);
    const emptied = removeTiles(board, removedIds);
    let id = 100;
    const next = refill(emptied, pool, 0, seeded(4), () => ++id);
    board.forEach((tile, index) => {
      if (tile && !removedIds.includes(tile.id)) expect(next[index]?.id).toBe(tile.id);
    });
    expect(next.every((tile) => tile !== null)).toBe(true);
  });

  it("reshuffles the board, so a new word does not land in the freed slots", () => {
    const board = fullBoard(5);
    const shuffled = shuffleBoard(board, seeded(6));
    expect(shuffled.map((tile) => tile?.id).sort()).toEqual(board.map((tile) => tile?.id).sort());
    expect(shuffled.map((tile) => tile?.id)).not.toEqual(board.map((tile) => tile?.id));
  });

  it("writes a score to share, with the level and the words found", () => {
    const text = shareSortText(12400, 1, 9);
    expect(text).toContain("points");
    expect(text).toContain("Niveau N4 · 9 mots trouvés");
    expect(text).toContain("https://moriwords.com/jeux/tri");
    expect(shareSortText(0, 0, 1)).toContain("1 mot trouvé");
  });

  it("gets harder and pays more as the player succeeds", () => {
    expect(levelIndexFor(0)).toBe(0);
    expect(levelIndexFor(8)).toBe(1);
    expect(levelIndexFor(1000)).toBe(4);
    expect(multiplierFor(0)).toBe(1);
    expect(multiplierFor(3)).toBe(2);
    expect(multiplierFor(100)).toBe(5);
    expect(pointsFor(4, 12)).toBeGreaterThan(pointsFor(0, 0));
    expect(pointsFor(0, 0, false) * 4).toBe(pointsFor(0, 0));
  });
});
