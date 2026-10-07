import { COURSES } from "@/lib/course/courses";
import { stripMarks } from "@/lib/course/lessons";
import { GAME_WORDS, GAME_WORDS_N4 } from "@/lib/games/words";
import { JLPT_KANJI } from "@/lib/kanji/kanji";

// Dictionnaire tiré du contenu déjà écrit du site : vocabulaire des cours
// (N5 à N1), mots des mini-jeux et sens des 2 211 kanji. Consulté avant
// Claude : un mot courant reçoit son sens sans appel payant, y compris pour
// les comptes démo (qui n'ont pas accès à Claude).
type LocalMeaning = { meaning: string; source: "cours" | "jeux" | "kanji" };

const SOURCE_LABELS: Record<LocalMeaning["source"], string> = {
  cours: "Sens tiré du vocabulaire des cours MoriWords.",
  jeux: "Sens tiré du vocabulaire des mini-jeux MoriWords.",
  kanji: "Sens du kanji (référentiel des kanji JLPT).",
};

let dictionary: Map<string, LocalMeaning> | null = null;

function buildDictionary(): Map<string, LocalMeaning> {
  const entries = new Map<string, LocalMeaning>();
  // Le premier sens trouvé l'emporte : cours, puis jeux, puis kanji seuls.
  const add = (lemma: string, meaning: string, source: LocalMeaning["source"]) => {
    const key = lemma.trim();
    if (key && meaning.trim() && !entries.has(key)) entries.set(key, { meaning: meaning.trim(), source });
  };

  for (const lesson of COURSES.flatMap((course) => course.lessons)) {
    for (const word of lesson.vocabulary ?? []) add(stripMarks(word.ja), word.fr, "cours");
  }

  const gameWords = [...GAME_WORDS, ...GAME_WORDS_N4];
  for (const word of gameWords) add(word.written, word.fr, "jeux");
  // Écriture en kana seulement si elle ne désigne qu'un mot (はし : pont ou baguettes).
  const kanaCounts = new Map<string, number>();
  for (const word of gameWords) kanaCounts.set(word.kana, (kanaCounts.get(word.kana) ?? 0) + 1);
  for (const word of gameWords) if (kanaCounts.get(word.kana) === 1) add(word.kana, word.fr, "jeux");

  for (const entry of JLPT_KANJI) add(entry.kanji, entry.meaning, "kanji");
  return entries;
}

// Sens connu d'un mot (forme de base), ou null : Claude prend alors le relais
// pour un compte qui y a droit.
export function lookupLocalMeaning(lemma: string): { translation: string; explanation: string } | null {
  dictionary ??= buildDictionary();
  const entry = dictionary.get(lemma.trim());
  return entry ? { translation: entry.meaning, explanation: SOURCE_LABELS[entry.source] } : null;
}
