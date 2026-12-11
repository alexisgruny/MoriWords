import { WORD_LEVELS } from "@/lib/difficulty/classify";
import { isStudyKanji } from "@/lib/japanese/script";
import { JLPT_KANJI } from "@/lib/kanji/kanji";
import { kanjiWords } from "@/lib/kanji/kanji-pages";
import { lookalikesOf, rankedKanjiLures } from "@/lib/kanji/similar";
import { shuffle } from "@/lib/shuffle";
import JLPT_MEANINGS from "@/lib/translation/data/jlpt-meanings.json";

import { pickDistinctMeanings } from "./card-utils";

const BY_KANJI = new Map(JLPT_KANJI.map((entry) => [entry.kanji, entry]));

// Mots du même niveau, de la longueur la plus proche : 食べる pièges 飲む
// plutôt qu'une expression de huit caractères.
function sameLevelMeanings(lemma: string): string[] {
  const level = WORD_LEVELS[lemma];
  if (!level) return [];
  const words = Object.entries(JLPT_MEANINGS as Record<string, string>).filter(
    ([word]) => WORD_LEVELS[word] === level && word !== lemma,
  );
  const closest = words
    .sort(([a], [b]) => Math.abs(a.length - lemma.length) - Math.abs(b.length - lemma.length))
    .slice(0, 40);
  return shuffle(closest).map(([, meaning]) => meaning);
}

// Sens qui piègent pour un QCM de révision, sans Claude : pour un kanji seul,
// ceux des kanji qui lui ressemblent puis du même niveau ; pour un mot, ceux des
// mots qui partagent un kanji, qui ont un kanji proche, puis du même niveau.
// Peut en renvoyer moins que demandé (mot inconnu des listes JLPT).
export function quizLures(lemma: string, meaning: string, count = 3): string[] {
  const kanji = BY_KANJI.get(lemma);
  if (kanji) {
    return pickDistinctMeanings(
      rankedKanjiLures(kanji).map((entry) => entry.meaning),
      meaning,
      count,
    );
  }

  const chars = [...new Set(lemma)].filter(isStudyKanji);
  const others = (words: { word: string; meaning: string }[]) =>
    shuffle(words.filter((word) => word.word !== lemma)).map((word) => word.meaning);
  const sharing = others(chars.flatMap((char) => kanjiWords(char, 30)));
  const close = others(chars.flatMap((char) => lookalikesOf(char).flatMap((entry) => kanjiWords(entry.kanji, 5))));
  return pickDistinctMeanings([...sharing, ...close, ...sameLevelMeanings(lemma)], meaning, count);
}
