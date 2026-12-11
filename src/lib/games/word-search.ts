import type { GameWord } from "@/lib/games/words";

// Mots mêlés en hiragana : des mots cachés dans une grille de kana, en ligne,
// en colonne ou en diagonale (toujours dans le sens de lecture : un débutant
// lit de gauche à droite et de haut en bas). L'indice est le sens français.
// Logique pure, déterministe avec un générateur fourni (testable).

export type Cell = [row: number, column: number];
export type PlacedWord = { word: GameWord; cells: Cell[] };
export type WordSearch = { size: number; grid: string[][]; words: PlacedWord[] };

const DIRECTIONS: Cell[] = [
  [0, 1],
  [1, 0],
  [1, 1],
];

// Kana de remplissage : les plus courants, pour que les fausses pistes
// ressemblent à de vrais mots.
const FILLER = [
  ..."あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだでどばびぶべぼ",
];

const pick = <T>(items: T[], random: () => number): T => items[Math.floor(random() * items.length)];

// Kana d'un mot, un par case (les petits kana ゃ, っ… occupent leur propre case).
export const kanaOf = (word: GameWord) => [...word.kana];

export function buildWordSearch(pool: GameWord[], random: () => number, size = 8, count = 6): WordSearch {
  const grid: string[][] = Array.from({ length: size }, () => Array.from({ length: size }, () => ""));
  const placed: PlacedWord[] = [];
  // Mots de 2 à 6 kana, en hiragana seulement (les katakana se mêleraient mal).
  const candidates = pool.filter(
    (word) => /^[ぁ-ゖー]+$/.test(word.kana) && kanaOf(word).length >= 2 && kanaOf(word).length <= Math.min(6, size),
  );

  for (let attempt = 0; attempt < 400 && placed.length < count; attempt += 1) {
    const word = pick(candidates, random);
    if (!word || placed.some((other) => other.word.kana === word.kana || other.word.fr === word.fr)) continue;
    const letters = kanaOf(word);
    const [dRow, dColumn] = pick(DIRECTIONS, random);
    const row = Math.floor(random() * (size - dRow * (letters.length - 1)));
    const column = Math.floor(random() * (size - dColumn * (letters.length - 1)));
    const cells = letters.map((_, index): Cell => [row + dRow * index, column + dColumn * index]);
    // Une case partagée avec un autre mot doit porter le même kana.
    if (cells.some(([r, c], index) => grid[r][c] !== "" && grid[r][c] !== letters[index])) continue;
    cells.forEach(([r, c], index) => (grid[r][c] = letters[index]));
    placed.push({ word, cells });
  }

  for (const line of grid) {
    line.forEach((value, index) => {
      if (value === "") line[index] = pick(FILLER, random);
    });
  }
  return { size, grid, words: placed };
}

// Cases d'une ligne droite entre deux cases (horizontale, verticale ou
// diagonale), dans un sens ou dans l'autre ; null si elles ne sont pas alignées.
export function cellsBetween(start: Cell, end: Cell): Cell[] | null {
  const dRow = end[0] - start[0];
  const dColumn = end[1] - start[1];
  if (dRow !== 0 && dColumn !== 0 && Math.abs(dRow) !== Math.abs(dColumn)) return null;
  const length = Math.max(Math.abs(dRow), Math.abs(dColumn));
  const stepRow = Math.sign(dRow);
  const stepColumn = Math.sign(dColumn);
  return Array.from({ length: length + 1 }, (_, index): Cell => [
    start[0] + stepRow * index,
    start[1] + stepColumn * index,
  ]);
}

const sameCells = (a: Cell[], b: Cell[]) =>
  a.length === b.length && a.every(([r, c], index) => r === b[index][0] && c === b[index][1]);

// Le mot désigné par une sélection (lue dans un sens ou dans l'autre).
export function findWord(search: WordSearch, selection: Cell[]): PlacedWord | null {
  const reversed = [...selection].reverse();
  return search.words.find((placed) => sameCells(placed.cells, selection) || sameCells(placed.cells, reversed)) ?? null;
}
