import { type LessonSectionRef, findLessonSection } from "@/lib/course/lesson-sections";

// Pour chaque forme de conjugaison, la partie de leçon qui l'enseigne
// (vérifiée à la main). La fiche reprend ses explications, son piège et ses
// exemples. ～ぬ / ～ざる (n1-literary-negative) n'a pas de partie de leçon.
export const CONJUGATION_FORM_SECTIONS: Record<string, LessonSectionRef> = {
  "n5-masu": { lessonId: "verbes-masu", section: "Quatre terminaisons à connaître" },
  "n5-masen": { lessonId: "verbes-masu", section: "Quatre terminaisons à connaître" },
  "n5-mashita": { lessonId: "verbes-masu", section: "Quatre terminaisons à connaître" },
  "n5-te-form": { lessonId: "n5-forme-te", section: "Fabriquer la forme en て" },
  "n5-teiru": { lessonId: "n5-en-cours", section: "Une action en cours" },
  "n5-nai-form": { lessonId: "n5-formes-simples", section: "La forme en ない (négatif)" },
  "n5-ta-form": { lessonId: "n5-formes-simples", section: "La forme en た (passé)" },
  "n5-nakatta": { lessonId: "n5-formes-simples", section: "La forme en た (passé)" },
  "n5-i-adjective": { lessonId: "n5-adjectifs", section: "Les quatre formes" },
  "n5-na-adjective": { lessonId: "n5-adjectifs", section: "Les quatre formes" },
  "n5-tai": { lessonId: "n5-envies", section: "Vouloir faire, vouloir avoir" },
  "n5-mashou": { lessonId: "n5-raison-proposer", section: "Proposer : ～ましょう et ～ませんか" },
  "n4-volitional-plain": { lessonId: "n4-intentions", section: "La forme volitive : 行こう, 食べよう" },
  "n4-conditional-ba": { lessonId: "n4-conditions", section: "« Si… » : ～ば" },
  "n4-conditional-tara": { lessonId: "n4-conditions", section: "« Si, quand… » : ～たら" },
  "n4-potential": { lessonId: "n4-potentiel", section: "Fabriquer la forme potentielle" },
  "n4-passive": { lessonId: "n4-passif", section: "Fabriquer le passif" },
  "n4-nakereba": { lessonId: "n4-devoir-pouvoir", section: "« Je dois… » : ～なければなりません" },
  "n3-causative": { lessonId: "n4-causatif", section: "Fabriquer le causatif" },
  "n3-causative-passive": { lessonId: "n3-causatif-passif", section: "Fabriquer le causatif-passif" },
  "n3-sou-looks-like": { lessonId: "n4-avis", section: "« Ça a l'air… » : ～そうです" },
  "n2-sonkeigo-regular": {
    lessonId: "n4-politesse",
    section: "Les formes régulières : お～になる, お～する, お～ください",
  },
  "n2-kenjougo-regular": {
    lessonId: "n4-politesse",
    section: "Les formes régulières : お～になる, お～する, お～ください",
  },
  "n2-sonkeigo-irregular": { lessonId: "n4-politesse", section: "Les verbes spéciaux" },
  "n2-kenjougo-irregular": { lessonId: "n4-politesse", section: "Les verbes spéciaux" },
  "n1-tsutsu-aru": { lessonId: "n2-evolution", section: "En train de changer : つつある" },
};

export function lessonSectionForForm(formId: string) {
  return findLessonSection(CONJUGATION_FORM_SECTIONS[formId]);
}
