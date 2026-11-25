import { COURSES } from "@/lib/course/courses";
import { stripMarks } from "@/lib/course/lessons";
import { ANIME_QUOTES } from "@/lib/games/anime-quotes";
import { grammarPoints } from "@/lib/grammar/points";
import { STARTER_TEXT } from "@/lib/translation/starter-text";

// Phrases déjà traduites dans le contenu du site : répliques d'animes,
// exemples de grammaire (phrase du jour) et des leçons. Consultées avant
// Claude, y compris pour les comptes démo.
let sentences: Map<string, { translation: string; explanation: string }> | null = null;

// Comparaison sans espaces ni ponctuation (「海賊王に俺はなる」 = 海賊王に俺はなる！).
function normalize(text: string): string {
  return text.replace(/[\s。、，,.！!？?…・「」『』"]/g, "");
}

function buildSentences() {
  const entries = new Map<string, { translation: string; explanation: string }>();
  const add = (ja: string, fr: string, explanation: string) => {
    const key = normalize(ja);
    if (key && fr.trim() && !entries.has(key)) entries.set(key, { translation: fr.trim(), explanation });
  };

  add(
    STARTER_TEXT,
    "Demain aussi, on se donne à fond ensemble ! Surtout, n'abandonne pas.",
    "Phrase d'exemple de MoriWords, traduite à la main.",
  );
  for (const quote of ANIME_QUOTES) add(quote.ja, quote.fr, `Réplique de ${quote.speaker}, dans ${quote.anime}.`);
  for (const point of grammarPoints) {
    for (const example of point.examples)
      add(example.ja, example.fr, `Exemple du point de grammaire ${point.pattern}.`);
  }
  for (const lesson of COURSES.flatMap((course) => course.lessons)) {
    for (const example of lesson.sections.flatMap((section) => section.examples ?? [])) {
      add(stripMarks(example.ja), example.fr, `Exemple de la leçon « ${lesson.title} ».`);
    }
  }
  return entries;
}

// Traduction connue d'une phrase, ou null : Claude prend alors le relais pour
// un compte qui y a droit.
export function lookupLocalSentence(text: string): { translation: string; explanation: string } | null {
  sentences ??= buildSentences();
  return sentences.get(normalize(text)) ?? null;
}
