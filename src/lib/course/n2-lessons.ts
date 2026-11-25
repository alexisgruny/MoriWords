import type { Lesson } from "@/lib/course/lessons";
import { N2_LESSON_KANJI } from "@/lib/course/n2-kanji";
import { N2_JUGER_LESSONS } from "@/lib/course/n2-lessons-juger";
import { N2_LIENS_LESSONS } from "@/lib/course/n2-lessons-liens";
import { N2_STYLE_LESSONS } from "@/lib/course/n2-lessons-style";
import { N2_TEMPS_LESSONS } from "@/lib/course/n2-lessons-temps";

// Cours N2 : après le cours N3, le programme du JLPT N2 au format enrichi
// (règle, partie en couleur, pièges, kanji, QCM puis écrit). Écrit à la main
// (aucun appel à Claude), vérifié par courses.test.ts.
export const N2_PARTS: { title: string; lessonIds: string[] }[] = [
  { title: "Juger et affirmer", lessonIds: ["n2-obligation", "n2-risque", "n2-affirmer", "n2-limite"] },
  { title: "Temps et déroulement", lessonIds: ["n2-des-que", "n2-cadre", "n2-evolution", "n2-aboutir"] },
  { title: "Contrastes et causes", lessonIds: ["n2-contraste", "n2-ajouter", "n2-point-de-vue", "n2-cause"] },
  {
    title: "Style écrit et sentiments",
    lessonIds: ["n2-condition", "n2-conseils", "n2-documents", "n2-sentiments", "n2-bilan"],
  },
];

const LESSONS_BY_ID = new Map(
  [...N2_JUGER_LESSONS, ...N2_TEMPS_LESSONS, ...N2_LIENS_LESSONS, ...N2_STYLE_LESSONS].map((lesson) => [
    lesson.id,
    lesson,
  ]),
);

export const N2_LESSONS: Lesson[] = N2_PARTS.flatMap((part) => part.lessonIds).map((id, index) => {
  const lesson = LESSONS_BY_ID.get(id);
  if (!lesson) {
    throw new Error(`Leçon N2 introuvable : ${id}`);
  }
  return { ...lesson, number: index + 1, kanji: N2_LESSON_KANJI[id] };
});
