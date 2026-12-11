import { LESSONS, type Lesson } from "@/lib/course/lessons";
import { N1_LESSONS, N1_PARTS } from "@/lib/course/n1-lessons";
import { N2_LESSONS, N2_PARTS } from "@/lib/course/n2-lessons";
import { N3_LESSONS, N3_PARTS } from "@/lib/course/n3-lessons";
import { N4_LESSONS, N4_PARTS } from "@/lib/course/n4-lessons";
import { N5_LESSONS, N5_PARTS } from "@/lib/course/n5-lessons";
import type { GrammarLevel } from "@/lib/grammar/points";

// Cours de l'onglet « Leçons », du plus facile au plus avancé. Le parcours
// débutant garde son adresse historique (/parcours) ; les suivants vivent
// sous /lecons/<id>. Pour ajouter un niveau : un fichier de leçons, puis une
// entrée ici (les pages, le sitemap et la validation suivent).
export type Course = {
  id: string;
  title: string;
  level: string;
  summary: string;
  basePath: string;
  lessons: Lesson[];
  // Palier à passer une fois le cours fini.
  examLevel: GrammarLevel;
  // Découpage en parties (sommaire du cours), et objectif affiché en tête.
  parts?: { title: string; lessonIds: string[] }[];
  goal?: string;
};

export const COURSES: Course[] = [
  {
    id: "debutant",
    title: "Parcours débutant",
    level: "Débutant",
    summary: "Des kana à ton premier texte : les bases, en 10 leçons courtes.",
    basePath: "/parcours",
    lessons: LESSONS,
    examLevel: "N5",
  },
  {
    id: "n5",
    title: "Cours N5",
    level: "N5",
    summary:
      "Tout le programme du JLPT N5 en 16 leçons : nombres, heure, particules, adjectifs, formes des verbes, ～ている, permission, comparaisons, compteurs… avec exercices écrits et les 79 kanji N5.",
    parts: N5_PARTS,
    goal: "Objectif : être capable de passer le JLPT N5 à la fin du cours.",
    basePath: "/lecons/n5",
    lessons: N5_LESSONS,
    examLevel: "N5",
  },
  {
    id: "n4",
    title: "Cours N4",
    level: "N4",
    summary:
      "Tout le programme du JLPT N4 en 19 leçons : style familier, potentiel, passif, causatif, conditions, buts, donner et recevoir, suppositions, politesse… avec exercices écrits et les 166 kanji N4.",
    parts: N4_PARTS,
    goal: "Objectif : être capable de passer le JLPT N4 à la fin du cours.",
    basePath: "/lecons/n4",
    lessons: N4_LESSONS,
    examLevel: "N4",
  },
  {
    id: "n3",
    title: "Cours N3",
    level: "N3",
    summary:
      "Le programme du JLPT N3 en 17 leçons : certitude et apparences, citations, moments, « seulement », changements, causes, conditions, concessions, causatif-passif, politesse au travail… avec exercices écrits et les 367 kanji N3.",
    parts: N3_PARTS,
    goal: "Objectif : être capable de passer le JLPT N3 à la fin du cours.",
    basePath: "/lecons/n3",
    lessons: N3_LESSONS,
    examLevel: "N3",
  },
  {
    id: "n2",
    title: "Cours N2",
    level: "N2",
    summary:
      "Le programme du JLPT N2 en 17 leçons : ざるを得ない, かねない, に決まっている, 次第, において, 一方だ, 末に, ものの, ばかりか, にしては, だけに, ないことには, ものだ, に基づいて, てたまらない… avec exercices écrits et les 367 kanji N2.",
    parts: N2_PARTS,
    goal: "Objectif : être capable de passer le JLPT N2 à la fin du cours.",
    basePath: "/lecons/n2",
    lessons: N2_LESSONS,
    examLevel: "N2",
  },
  {
    id: "n1",
    title: "Cours N1",
    level: "N1",
    summary:
      "La grammaire et la lecture du JLPT N1 en 17 leçons : たりとも, ならでは, に至るまで, ともなると, といえども, をよそに, ものを, が最後, を余儀なくされる, てやまない, かたわら, や否や, に即して, べく, に値する, とあって… avec un article de presse en bilan et les kanji clés de chaque leçon.",
    parts: N1_PARTS,
    goal: "Objectif : maîtriser la grammaire et la lecture du JLPT N1.",
    basePath: "/lecons/n1",
    lessons: N1_LESSONS,
    examLevel: "N1",
  },
];

// Toutes les leçons validables (identifiants uniques entre les cours).
export const ALL_LESSON_IDS = new Set(COURSES.flatMap((course) => course.lessons.map((lesson) => lesson.id)));

export function findCourse(id: string): Course | undefined {
  return COURSES.find((course) => course.id === id);
}

export function nextCourse(course: Course): Course | undefined {
  return COURSES[COURSES.indexOf(course) + 1];
}
