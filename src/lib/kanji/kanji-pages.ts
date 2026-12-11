import { COURSES } from "@/lib/course/courses";
import { stripMarks } from "@/lib/course/lessons";
import { GAME_WORDS, GAME_WORDS_N4 } from "@/lib/games/words";
import { GRAMMAR_POINT_DETAILS } from "@/lib/grammar/point-details";
import { grammarPoints } from "@/lib/grammar/points";
import { isStudyKanji } from "@/lib/japanese/script";
import { KANJI_PAGE_LEVELS, kanjiPagePath } from "./kanji-page-path";

import KANJI_WORDS from "./data/kanji-words.json";
import { JLPT_KANJI, type KanjiEntry } from "./kanji";

// Fiches kanji publiques (/kanji/[kanji]) pour le référencement : seulement les
// niveaux où le site a de quoi les remplir (mots et phrases des cours), plutôt
// que 2 200 pages presque vides.
export const KANJI_WITH_PAGE: KanjiEntry[] = JLPT_KANJI.filter((entry) => KANJI_PAGE_LEVELS.includes(entry.level));

const PAGE_SET = new Set(KANJI_WITH_PAGE.map((entry) => entry.kanji));

export function hasKanjiPage(kanji: string): boolean {
  return PAGE_SET.has(kanji);
}

export { kanjiPagePath };

export function findKanjiPage(kanji: string): KanjiEntry | undefined {
  return hasKanjiPage(kanji) ? KANJI_WITH_PAGE.find((entry) => entry.kanji === kanji) : undefined;
}

export type KanjiWord = { word: string; reading: string | null; meaning: string };
type KanjiExample = { ja: string; reading: string | null; fr: string; source: { label: string; href: string } };

export type KanjiPageContent = {
  entry: KanjiEntry;
  words: KanjiWord[];
  examples: KanjiExample[];
  lessons: Array<{ title: string; href: string; course: string }>;
  previous: KanjiEntry | null;
  next: KanjiEntry | null;
};

// Fiches assez fournies pour Google (mots ou phrases d'exemple) : sitemap.
export function indexableKanjiPaths(): string[] {
  return KANJI_WITH_PAGE.filter((entry) => {
    const content = kanjiPageContent(entry);
    return content.words.length > 0 || content.examples.length > 0;
  }).map((entry) => kanjiPagePath(entry.kanji));
}

const MAX_WORDS = 12;
const MAX_EXAMPLES = 8;

// Mots qui contiennent le kanji : d'abord ceux écrits à la main (vocabulaire
// des cours, mini-jeux), puis le vocabulaire JLPT dont la lecture a été
// calculée et relue une fois (scripts/generate-kanji-words.mts).
let wordIndex: Map<string, KanjiWord[]> | null = null;

function buildWordIndex(): Map<string, KanjiWord[]> {
  const handWritten: KanjiWord[] = [];
  for (const lesson of COURSES.flatMap((course) => course.lessons)) {
    for (const word of lesson.vocabulary ?? []) {
      handWritten.push({
        word: stripMarks(word.ja),
        reading: word.reading ? stripMarks(word.reading) : null,
        meaning: stripMarks(word.fr),
      });
    }
  }
  for (const word of [...GAME_WORDS, ...GAME_WORDS_N4])
    handWritten.push({ word: word.written, reading: word.kana, meaning: word.fr });

  const index = new Map<string, KanjiWord[]>();
  const add = (kanji: string, word: KanjiWord) => {
    const list = index.get(kanji) ?? [];
    if (!list.some((known) => known.word === word.word)) index.set(kanji, [...list, word]);
  };
  for (const word of handWritten) for (const char of new Set(word.word)) if (isStudyKanji(char)) add(char, word);
  // [mot, lecture, sens] pour chaque kanji.
  for (const [kanji, words] of Object.entries(KANJI_WORDS as Record<string, string[][]>)) {
    for (const [word, reading, meaning] of words) add(kanji, { word, reading, meaning });
  }
  return index;
}

export function kanjiWords(kanji: string, limit = MAX_WORDS): KanjiWord[] {
  wordIndex ??= buildWordIndex();
  return (wordIndex.get(kanji) ?? []).slice(0, limit);
}

// Toutes les phrases relues du site, avec leur traduction : exemples des
// leçons et des fiches de grammaire (avec lecture), puis réponses des QCM et
// des exercices écrits des leçons (sans lecture).
let sentencePool: KanjiExample[] | null = null;

function buildSentencePool(): KanjiExample[] {
  const pool: KanjiExample[] = [];
  const seen = new Set<string>();
  const add = (example: KanjiExample) => {
    if (seen.has(example.ja)) return;
    seen.add(example.ja);
    pool.push(example);
  };
  const lessons = COURSES.flatMap((course) =>
    course.lessons.map((lesson) => ({
      lesson,
      source: { label: `Leçon : ${lesson.title}`, href: `${course.basePath}/${lesson.id}` },
    })),
  );
  for (const { lesson, source } of lessons) {
    for (const example of lesson.sections.flatMap((section) => section.examples ?? [])) {
      add({
        ja: stripMarks(example.ja),
        reading: example.reading ? stripMarks(example.reading) : null,
        fr: stripMarks(example.fr),
        source,
      });
    }
  }
  for (const point of grammarPoints) {
    const source = { label: `Grammaire : ${point.pattern}`, href: `/grammaire/${point.id}` };
    for (const example of GRAMMAR_POINT_DETAILS[point.id]?.examples ?? []) {
      add({
        ja: stripMarks(example.ja),
        reading: example.reading ? stripMarks(example.reading) : null,
        fr: stripMarks(example.fr),
        source,
      });
    }
  }
  for (const { lesson, source } of lessons) {
    const questions =
      lesson.exercise.kind === "lesson-qcm"
        ? lesson.exercise.questions.map((question) => ({ ja: question.answer, fr: question.fr }))
        : [];
    const written = (lesson.writing?.questions ?? []).map((question) => ({ ja: question.answers[0], fr: question.fr }));
    for (const { ja, fr } of [...questions, ...written]) if (ja) add({ ja, reading: null, fr, source });
  }
  return pool;
}

export function kanjiPageContent(entry: KanjiEntry): KanjiPageContent {
  const lessons = COURSES.flatMap((course) => course.lessons.map((lesson) => ({ course, lesson })));

  // Phrases qui contiennent le kanji : celles avec lecture d'abord, puis les
  // plus courtes.
  sentencePool ??= buildSentencePool();
  const examples = sentencePool
    .filter((example) => example.ja.includes(entry.kanji))
    .sort((a, b) => Number(a.reading === null) - Number(b.reading === null) || a.ja.length - b.ja.length);

  const teaching = lessons
    .filter(
      ({ lesson }) =>
        (lesson.kanji ?? []).includes(entry.kanji) ||
        (lesson.exercise.kind === "kanji" && lesson.exercise.kanji.includes(entry.kanji)),
    )
    .map(({ course, lesson }) => ({
      title: lesson.title,
      href: `${course.basePath}/${lesson.id}`,
      course: course.title,
    }));

  const sameLevel = KANJI_WITH_PAGE.filter((candidate) => candidate.level === entry.level);
  const index = sameLevel.findIndex((candidate) => candidate.kanji === entry.kanji);

  return {
    entry,
    words: kanjiWords(entry.kanji),
    examples: examples.slice(0, MAX_EXAMPLES),
    lessons: teaching,
    previous: index > 0 ? sameLevel[index - 1] : null,
    next: index >= 0 && index < sameLevel.length - 1 ? sameLevel[index + 1] : null,
  };
}

// Lectures sans le point des okurigana (た.べる → たべる).
export function cleanReading(reading: string): string {
  return reading.replace(/\./g, "").replace(/-/g, "");
}
