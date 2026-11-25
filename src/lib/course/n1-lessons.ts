import type { Lesson } from "@/lib/course/lessons";
import { N1_LESSON_KANJI } from "@/lib/course/n1-kanji";
import { N1_FORMEL_LESSONS } from "@/lib/course/n1-lessons-formel";
import { N1_INSISTER_LESSONS } from "@/lib/course/n1-lessons-insister";
import { N1_OPPOSER_LESSONS } from "@/lib/course/n1-lessons-opposer";
import { N1_SUBIR_LESSONS } from "@/lib/course/n1-lessons-subir";

// Cours N1 : après le cours N2, la grammaire et la lecture du JLPT N1 au
// format enrichi. Les 1 200 kanji N1 ne tiennent pas dans des leçons : chaque
// leçon garde les kanji clés de ses textes (n1-kanji.ts), le reste se
// travaille dans l'onglet Kanji. Vérifié par courses.test.ts.
export const N1_PARTS: { title: string; lessonIds: string[] }[] = [
  { title: "Insister et limiter", lessonIds: ["n1-extreme", "n1-unique", "n1-etendue", "n1-statut"] },
  {
    title: "Concessions et oppositions",
    lessonIds: ["n1-concession", "n1-indifference", "n1-regrets", "n1-irreversible"],
  },
  { title: "Situations imposées", lessonIds: ["n1-contraint", "n1-extremes", "n1-parallele", "n1-aussitot"] },
  {
    title: "La langue formelle",
    lessonIds: ["n1-reference", "n1-but-cause", "n1-valeur", "n1-situations", "n1-bilan"],
  },
];

const LESSONS_BY_ID = new Map(
  [...N1_INSISTER_LESSONS, ...N1_OPPOSER_LESSONS, ...N1_SUBIR_LESSONS, ...N1_FORMEL_LESSONS].map((lesson) => [
    lesson.id,
    lesson,
  ]),
);

export const N1_LESSONS: Lesson[] = N1_PARTS.flatMap((part) => part.lessonIds).map((id, index) => {
  const lesson = LESSONS_BY_ID.get(id);
  if (!lesson) {
    throw new Error(`Leçon N1 introuvable : ${id}`);
  }
  return { ...lesson, number: index + 1, kanji: N1_LESSON_KANJI[id] };
});
