import { COURSES } from "@/lib/course/courses";
import { stripMarks } from "@/lib/course/lessons";
import { ANIME_TITLES } from "@/lib/games/anime";
import { ANIME_QUOTES } from "@/lib/games/anime-quotes";
import { GAME_WORDS, GAME_WORDS_N4 } from "@/lib/games/words";
import { JLPT_KANJI } from "@/lib/kanji/kanji";
import { GRAMMAR_WORDS, potentialBase } from "@/lib/translation/grammar-words";

// Sens généré une fois par IA pour le vocabulaire JLPT N5 à N3 (voir
// scripts/generate-jlpt-meanings.mjs) : ne sert qu'après le contenu écrit à la main.
import JLPT_MEANINGS from "./data/jlpt-meanings.json";

// Dictionnaire tiré du contenu déjà écrit du site : vocabulaire des cours
// (N5 à N1), mots des mini-jeux, mots des titres et répliques d'animes,
// vocabulaire JLPT N5 à N3 et sens des 2 211 kanji. Consulté avant
// Claude : un mot courant reçoit son sens sans appel payant, y compris pour
// les comptes démo (qui n'ont pas accès à Claude).
type LocalMeaning = { meaning: string; source: "cours" | "jeux" | "anime" | "grammaire" | "jlpt" | "kanji" };

const SOURCE_LABELS: Record<LocalMeaning["source"], string> = {
  cours: "Sens tiré du vocabulaire des cours MoriWords.",
  jeux: "Sens tiré du vocabulaire des mini-jeux MoriWords.",
  anime: "Sens tiré des titres et répliques d'animes expliqués sur MoriWords.",
  grammaire: "Mot de grammaire ou nom courant, expliqué par MoriWords.",
  jlpt: "Sens général du mot (vocabulaire JLPT, traduit une fois par IA).",
  kanji: "Sens du kanji (référentiel des kanji JLPT).",
};

let dictionary: Map<string, LocalMeaning> | null = null;

function buildDictionary(): Map<string, LocalMeaning> {
  const entries = new Map<string, LocalMeaning>();
  // Le premier sens trouvé l'emporte : cours, jeux, animes (écrits à la main),
  // puis vocabulaire JLPT généré, puis kanji seuls.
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

  // Mots des titres et répliques d'animes (sans les particules seules, et sans
  // la précision entre parenthèses, gardée pour la page de la réplique).
  for (const part of [...ANIME_TITLES, ...ANIME_QUOTES].flatMap((item) => item.parts)) {
    if (/^[぀-ゟ]$/.test(part.ja)) continue;
    add(part.ja, part.fr.replace(/\s*\([^)]*\)/g, "").trim(), "anime");
  }

  for (const [word, meaning] of Object.entries(GRAMMAR_WORDS)) add(word, meaning, "grammaire");

  for (const [word, meaning] of Object.entries(JLPT_MEANINGS as Record<string, string>)) add(word, meaning, "jlpt");

  for (const entry of JLPT_KANJI) add(entry.kanji, entry.meaning, "kanji");
  return entries;
}

// Sens connu d'un mot (forme de base), ou null : Claude prend alors le relais
// pour un compte qui y a droit.
export function lookupLocalMeaning(lemma: string): { translation: string; explanation: string } | null {
  dictionary ??= buildDictionary();
  const entry = dictionary.get(lemma.trim());
  if (entry) return { translation: entry.meaning, explanation: SOURCE_LABELS[entry.source] };
  // Forme potentielle (読める) : renvoyée au verbe de base, s'il est connu.
  const base = potentialBase(lemma.trim());
  const baseEntry = base ? dictionary.get(base) : undefined;
  return base && baseEntry
    ? {
        translation: `pouvoir : forme potentielle de ${base} (${baseEntry.meaning})`,
        explanation: SOURCE_LABELS[baseEntry.source],
      }
    : null;
}
