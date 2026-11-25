// Le grand tri : un plateau de tuiles (kanji, kana, sens en français). Trois
// tuiles d'un même mot se retirent ensemble ; une tuile seule, dont les deux
// autres ne sont pas sur le plateau, part à la poubelle. Logique pure,
// déterministe avec un générateur fourni (testable).

export type SortWord = { written: string; kana: string; fr: string };
export type SortLevel = "N5" | "N4" | "N3" | "N2" | "N1";
export const SORT_LEVELS: SortLevel[] = ["N5", "N4", "N3", "N2", "N1"];
export type SortPool = Record<SortLevel, SortWord[]>;

export type TileKind = "kanji" | "kana" | "fr";
// role : tuile d'un mot complet sur le plateau, ou intrus (seule de son mot).
export type Tile = { id: number; word: string; kind: TileKind; text: string; role: "trio" | "intrus" };
export type Board = (Tile | null)[];

export const BOARD_SIZE = 8;
// Un seul mot complet à trouver parmi des intrus : avec deux, on repérait
// trop vite les bonnes tuiles.
const TRIOS_ON_BOARD = 1;
const INTRUDERS_ON_BOARD = BOARD_SIZE - 3;

// Trios trouvés avant de passer au niveau suivant (N5 -> N4 -> … -> N1).
export const SUCCESSES_PER_LEVEL = 8;
// Points par bonne réponse selon le niveau, multipliés par la série.
const LEVEL_POINTS = [100, 150, 200, 300, 400];

export const GAME_SECONDS = 5 * 60;
export const LIVES = 3;

export function levelIndexFor(successes: number): number {
  return Math.min(SORT_LEVELS.length - 1, Math.floor(successes / SUCCESSES_PER_LEVEL));
}

// Série de bonnes réponses d'affilée : x2 à 3, x3 à 6… jusqu'à x5.
export function multiplierFor(streak: number): number {
  return Math.min(5, 1 + Math.floor(streak / 3));
}

// Un intrus jeté rapporte le quart d'un trio : il y en a cinq par plateau, et
// les jeter un à un ne doit pas valoir mieux que chercher le mot complet.
export function pointsFor(levelIndex: number, streak: number, trio = true): number {
  const points = LEVEL_POINTS[levelIndex] * multiplierFor(streak);
  return trio ? points : Math.round(points / 4);
}

const keyOf = (word: SortWord) => `${word.written}|${word.kana}`;
const textOf = (word: SortWord, kind: TileKind) =>
  kind === "kanji" ? word.written : kind === "kana" ? word.kana : word.fr;

// Un mot peut aller sur le plateau si aucune de ses trois faces n'y est déjà
// (deux tuiles « étudiant » rendraient le tri ambigu).
function fits(word: SortWord, board: Board): boolean {
  const texts = new Set(board.filter((tile) => tile !== null).map((tile) => tile.text));
  return (
    !texts.has(word.written) &&
    !texts.has(word.kana) &&
    !texts.has(word.fr) &&
    !board.some((tile) => tile?.word === keyOf(word))
  );
}

// Pioche : le niveau en cours surtout, un peu des niveaux d'avant.
function pickWord(pool: SortPool, levelIndex: number, board: Board, random: () => number): SortWord | null {
  const level = levelIndex > 0 && random() < 0.25 ? Math.floor(random() * levelIndex) : levelIndex;
  for (const candidates of [
    pool[SORT_LEVELS[level]],
    pool[SORT_LEVELS[levelIndex]],
    ...SORT_LEVELS.map((name) => pool[name]),
  ]) {
    const usable = candidates.filter((word) => fits(word, board));
    if (usable.length > 0) return usable[Math.floor(random() * usable.length)];
  }
  return null;
}

// Complète le plateau : des mots entiers et des intrus jusqu'au compte, dans
// les cases libres (les tuiles en place ne bougent pas).
export function refill(
  board: Board,
  pool: SortPool,
  levelIndex: number,
  random: () => number,
  nextId: () => number,
): Board {
  const next = [...board];
  const free = () => next.flatMap((tile, index) => (tile === null ? [index] : []));
  const place = (tile: Tile) => {
    const slots = free();
    next[slots[Math.floor(random() * slots.length)]] = tile;
  };
  const trios = () => new Set(next.filter((tile) => tile?.role === "trio").map((tile) => tile!.word)).size;
  const intruders = () => next.filter((tile) => tile?.role === "intrus").length;

  while (trios() < TRIOS_ON_BOARD && free().length >= 3) {
    const word = pickWord(pool, levelIndex, next, random);
    if (!word) break;
    for (const kind of ["kanji", "kana", "fr"] as const)
      place({ id: nextId(), word: keyOf(word), kind, text: textOf(word, kind), role: "trio" });
  }
  while (intruders() < INTRUDERS_ON_BOARD && free().length >= 1) {
    const word = pickWord(pool, levelIndex, next, random);
    if (!word) break;
    const kind = (["kanji", "kana", "fr"] as const)[Math.floor(random() * 3)];
    place({ id: nextId(), word: keyOf(word), kind, text: textOf(word, kind), role: "intrus" });
  }
  return next;
}

// Plateau remélangé après chaque bonne réponse : sinon les trois tuiles du
// nouveau mot arrivaient dans les cases libérées, et il suffisait de retoucher
// les mêmes cases en boucle.
export function shuffleBoard(board: Board, random: () => number): Board {
  const next = [...board];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [next[index], next[other]] = [next[other], next[index]];
  }
  return next;
}

// Trois tuiles d'un même mot, une de chaque sorte.
export function isTrio(tiles: Tile[]): boolean {
  return (
    tiles.length === 3 &&
    tiles.every((tile) => tile.word === tiles[0].word) &&
    new Set(tiles.map((tile) => tile.kind)).size === 3
  );
}

// Une tuile est un intrus si aucune autre tuile de son mot n'est sur le plateau.
export function isIntruder(tile: Tile, board: Board): boolean {
  return !board.some((other) => other !== null && other.id !== tile.id && other.word === tile.word);
}

export function removeTiles(board: Board, ids: number[]): Board {
  return board.map((tile) => (tile && ids.includes(tile.id) ? null : tile));
}

// Texte à partager en fin de partie (même esprit que le défi du jour).
export function shareSortText(score: number, levelIndex: number, words: number): string {
  const found = `${words} mot${words > 1 ? "s" : ""} trouvé${words > 1 ? "s" : ""}`;
  return `MoriWords · Le grand tri\n${score.toLocaleString("fr-FR")} points 🗑️\nNiveau ${SORT_LEVELS[levelIndex]} · ${found}\nhttps://moriwords.com/jeux/tri`;
}

// Les trois faces d'un mot, pour expliquer une erreur.
export function wordFaces(word: string, pool: SortPool): SortWord | null {
  for (const level of SORT_LEVELS) {
    const found = pool[level].find((candidate) => keyOf(candidate) === word);
    if (found) return found;
  }
  return null;
}
