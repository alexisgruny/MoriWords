import { GAME_WORDS, GAME_WORDS_N4 } from "@/lib/games/words";
import KANJI_WORDS from "@/lib/kanji/data/kanji-words.json";

// Écriture en kanji d'un mot noté en kana (les mots du parcours débutant :
// がくせい → 学生), pour l'afficher en révision une fois le mot découvert.
// Seulement quand elle est connue et sans ambiguïté (きる : 切る ou 着る) ; les
// mots des mini-jeux tranchent (こうえん : 公園, le mot du cours).
const KANA_ONLY = /^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u;

let index: Map<string, string | null> | null = null;

// Une table par source : null quand une même lecture a plusieurs écritures.
function uniqueByReading(pairs: [reading: string, written: string][]): Map<string, string | null> {
  const map = new Map<string, string | null>();
  for (const [reading, written] of pairs) {
    if (!reading || reading === written) continue;
    const known = map.get(reading);
    map.set(reading, known === undefined || known === written ? written : null);
  }
  return map;
}

function buildIndex(): Map<string, string | null> {
  // Mots des mini-jeux (écrits à la main) d'abord, puis le vocabulaire JLPT.
  const games = uniqueByReading([...GAME_WORDS, ...GAME_WORDS_N4].map((word) => [word.kana, word.written]));
  const jlpt = uniqueByReading(
    Object.values(KANJI_WORDS as Record<string, string[][]>).flatMap((words) =>
      words.map(([written, reading]) => [reading, written] as [string, string]),
    ),
  );
  // Un mot des jeux écrit en kana (おいしい) s'écrit d'habitude ainsi : pas de
  // kanji tiré de la liste JLPT (美味しい).
  const kanaWords = [...GAME_WORDS, ...GAME_WORDS_N4]
    .filter((word) => word.written === word.kana)
    .map((word) => [word.kana, null] as const);
  return new Map<string, string | null>([...jlpt, ...kanaWords, ...games]);
}

export function writtenFormOf(lemma: string): string | null {
  if (!KANA_ONLY.test(lemma)) return null;
  index ??= buildIndex();
  return index.get(lemma) ?? null;
}
