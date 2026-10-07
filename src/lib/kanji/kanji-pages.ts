import { COURSES } from "@/lib/course/courses";
import { stripMarks } from "@/lib/course/lessons";
import { GAME_WORDS, GAME_WORDS_N4 } from "@/lib/games/words";
import { KANJI_PAGE_LEVELS, kanjiPagePath } from "./kanji-page-path";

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

type KanjiWord = { word: string; reading: string | null; meaning: string };
type KanjiExample = { ja: string; reading: string | null; fr: string; lesson: { title: string; href: string } };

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
const MAX_EXAMPLES = 5;

export function kanjiPageContent(entry: KanjiEntry): KanjiPageContent {
  const lessons = COURSES.flatMap((course) => course.lessons.map((lesson) => ({ course, lesson })));

  // Mots des cours puis des mini-jeux qui contiennent le kanji, sans doublon.
  const words = new Map<string, KanjiWord>();
  for (const { lesson } of lessons) {
    for (const word of lesson.vocabulary ?? []) {
      const written = stripMarks(word.ja);
      if (written.includes(entry.kanji) && !words.has(written)) {
        words.set(written, { word: written, reading: word.reading ? stripMarks(word.reading) : null, meaning: stripMarks(word.fr) });
      }
    }
  }
  for (const word of [...GAME_WORDS, ...GAME_WORDS_N4]) {
    if (word.written.includes(entry.kanji) && !words.has(word.written)) {
      words.set(word.written, { word: word.written, reading: word.kana, meaning: word.fr });
    }
  }

  // Phrases d'exemple des leçons qui contiennent le kanji (courtes d'abord).
  const examples: KanjiExample[] = [];
  const seen = new Set<string>();
  for (const { course, lesson } of lessons) {
    for (const section of lesson.sections) {
      for (const example of section.examples ?? []) {
        const ja = stripMarks(example.ja);
        if (ja.includes(entry.kanji) && !seen.has(ja)) {
          seen.add(ja);
          examples.push({
            ja,
            reading: example.reading ? stripMarks(example.reading) : null,
            fr: stripMarks(example.fr),
            lesson: { title: lesson.title, href: `${course.basePath}/${lesson.id}` },
          });
        }
      }
    }
  }
  examples.sort((a, b) => a.ja.length - b.ja.length);

  const teaching = lessons
    .filter(({ lesson }) => (lesson.kanji ?? []).includes(entry.kanji) || (lesson.exercise.kind === "kanji" && lesson.exercise.kanji.includes(entry.kanji)))
    .map(({ course, lesson }) => ({ title: lesson.title, href: `${course.basePath}/${lesson.id}`, course: course.title }));

  const sameLevel = KANJI_WITH_PAGE.filter((candidate) => candidate.level === entry.level);
  const index = sameLevel.findIndex((candidate) => candidate.kanji === entry.kanji);

  return {
    entry,
    words: [...words.values()].slice(0, MAX_WORDS),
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
