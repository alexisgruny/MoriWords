import { COURSES } from "@/lib/course/courses";
import { stripMarks } from "@/lib/course/lessons";
import type { SortLevel, SortPool, SortWord } from "@/lib/games/sort-game";
import { GAME_WORDS, GAME_WORDS_N4 } from "@/lib/games/words";
import { hasKanji } from "@/lib/japanese/script";

// Mots du grand tri, par niveau : ceux des mini-jeux et le vocabulaire des
// cours, avec une écriture en kanji, une lecture en kana et un sens court
// (il doit tenir sur une tuile). Préparé côté serveur : la page ne reçoit
// que ces listes, pas les cours entiers.
const MAX_MEANING = 26;
const MAX_PER_LEVEL = 160;

export function buildSortPool(): SortPool {
  const pool: SortPool = { N5: [], N4: [], N3: [], N2: [], N1: [] };
  const seen = new Set<string>();
  const add = (level: SortLevel, word: SortWord) => {
    const fr = word.fr.split(/[;(]/)[0].trim();
    if (!hasKanji(word.written) || !word.kana || word.kana === word.written || !fr || fr.length > MAX_MEANING) return;
    if (seen.has(word.written) || pool[level].length >= MAX_PER_LEVEL) return;
    seen.add(word.written);
    pool[level].push({ written: word.written, kana: word.kana, fr });
  };

  for (const word of GAME_WORDS) add("N5", word);
  for (const word of GAME_WORDS_N4) add("N4", word);
  for (const course of COURSES) {
    const level: SortLevel = course.level === "Débutant" ? "N5" : (course.level as SortLevel);
    for (const word of course.lessons.flatMap((lesson) => lesson.vocabulary ?? [])) {
      add(level, { written: stripMarks(word.ja), kana: stripMarks(word.reading ?? ""), fr: stripMarks(word.fr) });
    }
  }
  return pool;
}
