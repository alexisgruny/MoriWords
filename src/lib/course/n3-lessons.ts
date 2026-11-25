import type { Lesson } from "@/lib/course/lessons";
import { N3_LESSON_KANJI } from "@/lib/course/n3-kanji";
import { N3_LIENS_LESSONS } from "@/lib/course/n3-lessons-liens";
import { N3_NUANCER_LESSONS } from "@/lib/course/n3-lessons-nuancer";
import { N3_REGISTRE_LESSONS } from "@/lib/course/n3-lessons-registre";
import { N3_TEMPS_LESSONS } from "@/lib/course/n3-lessons-temps";

// Cours N3 : après le cours N4, le programme du JLPT N3 au format enrichi
// (règle, partie en couleur, pièges, kanji, QCM puis écrit). Écrit à la main
// (aucun appel à Claude), vérifié par courses.test.ts.
export const N3_PARTS: { title: string; lessonIds: string[] }[] = [
  { title: "Nuancer ses propos", lessonIds: ["n3-certitude", "n3-apparence", "n3-citer", "n3-nier"] },
  { title: "Le temps et les quantités", lessonIds: ["n3-moment", "n3-seulement", "n3-changer", "n3-proportion"] },
  { title: "Causes, buts, conditions", lessonIds: ["n3-cause", "n3-but", "n3-conditions", "n3-concession"] },
  {
    title: "Formes et registre",
    lessonIds: ["n3-causatif-passif", "n3-politesse", "n3-relations", "n3-etat", "n3-bilan"],
  },
];

const LESSONS_BY_ID = new Map(
  [...N3_NUANCER_LESSONS, ...N3_TEMPS_LESSONS, ...N3_LIENS_LESSONS, ...N3_REGISTRE_LESSONS].map((lesson) => [
    lesson.id,
    lesson,
  ]),
);

export const N3_LESSONS: Lesson[] = N3_PARTS.flatMap((part) => part.lessonIds).map((id, index) => {
  const lesson = LESSONS_BY_ID.get(id);
  if (!lesson) {
    throw new Error(`Leçon N3 introuvable : ${id}`);
  }
  return { ...lesson, number: index + 1, kanji: N3_LESSON_KANJI[id] };
});
