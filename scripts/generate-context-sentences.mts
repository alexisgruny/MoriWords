// Génère une fois l'index des phrases de contexte des cartes : pour chaque
// mot, quelques phrases déjà traduites du site (exemples des leçons et de la
// grammaire, répliques d'animes) qui l'emploient, conjugué ou non. Découpage
// par kuromoji, aucun appel à Claude. Lu par les révisions des decks (mode
// « Dans la phrase » et exemple montré avec la réponse).
//
// Lancement : npx tsx scripts/generate-context-sentences.mts
import { mkdirSync, writeFileSync } from "node:fs";

import { COURSES } from "../src/lib/course/courses";
import { stripMarks } from "../src/lib/course/lessons";
import { ANIME_QUOTES } from "../src/lib/games/anime-quotes";
import { grammarPoints } from "../src/lib/grammar/points";
import { getJapaneseTokenizer } from "../src/lib/tokenizer/japanese-tokenizer";

const OUTPUT = "src/lib/decks/data/context-sentences.json";
const SENTENCES_PER_WORD = 3;
// Phrases trop longues : peu lisibles sur une carte de révision ; trop
// courtes (食べます, tirée d'un tableau de conjugaison) : pas un contexte.
const MAX_LENGTH = 40;
const MIN_LENGTH = 6;
const MIN_WORDS = 2;
// Particules, auxiliaires, ponctuation : pas des mots de carte.
const SKIPPED = /助詞|助動詞|記号/;

const collected: Array<{ ja: string; fr: string }> = [];
const seen = new Set<string>();
const add = (ja: string, fr: string) => {
  const sentence = ja.trim();
  if (!sentence || !fr.trim() || sentence.length > MAX_LENGTH || sentence.length < MIN_LENGTH || seen.has(sentence))
    return;
  seen.add(sentence);
  collected.push({ ja: sentence, fr: fr.trim() });
};

for (const lesson of COURSES.flatMap((course) => course.lessons)) {
  for (const example of lesson.sections.flatMap((section) => section.examples ?? []))
    add(stripMarks(example.ja), example.fr);
}
for (const point of grammarPoints) for (const example of point.examples) add(example.ja, example.fr);
for (const quote of ANIME_QUOTES) add(quote.ja, quote.fr);

// Les plus courtes d'abord : elles seront choisies en premier pour chaque mot.
collected.sort((a, b) => a.ja.length - b.ja.length);

const tokenizer = getJapaneseTokenizer();
// Mot (forme de base) -> [indice de la phrase, forme du mot dans la phrase].
const index: Record<string, Array<[number, string]>> = {};
for (const [position, sentence] of collected.entries()) {
  const tokens = await tokenizer.tokenize(sentence.ja);
  if (tokens.filter((token) => !SKIPPED.test(token.partOfSpeech)).length < MIN_WORDS) continue;
  for (const token of tokens) {
    if (SKIPPED.test(token.partOfSpeech)) continue;
    const lemma = token.baseForm || token.surface;
    const entries = (index[lemma] ??= []);
    if (entries.length < SENTENCES_PER_WORD && !entries.some(([other]) => other === position))
      entries.push([position, token.surface]);
  }
}

mkdirSync("src/lib/decks/data", { recursive: true });
writeFileSync(OUTPUT, `${JSON.stringify({ sentences: collected.map(({ ja, fr }) => [ja, fr]), index })}\n`);
console.log(`${collected.length} phrases, ${Object.keys(index).length} mots indexés → ${OUTPUT}`);
