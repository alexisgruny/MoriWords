import { COURSES } from "@/lib/course/courses";
import { stripMarks } from "@/lib/course/lessons";
import { JLPT_KANJI } from "@/lib/kanji/kanji";

// Decks officiels JLPT N5 à N1 : le vocabulaire et les kanji des leçons de
// chaque niveau. Le contenu vient du code (les leçons) : personne ne peut le
// modifier depuis l'application. Chaque utilisateur qui révise reçoit une
// copie liée (Deck.officialId) dont seule la progression lui appartient.
type OfficialDeck = { id: string; level: string; courseIds: string[]; name: string; description: string };

export const OFFICIAL_DECKS: OfficialDeck[] = [
  { id: "jlpt-n5", level: "N5", courseIds: ["debutant", "n5"], name: "JLPT N5 · vocabulaire et kanji", description: "Les mots et les kanji du parcours débutant et du cours N5." },
  { id: "jlpt-n4", level: "N4", courseIds: ["n4"], name: "JLPT N4 · vocabulaire et kanji", description: "Les mots et les kanji du cours N4." },
  { id: "jlpt-n3", level: "N3", courseIds: ["n3"], name: "JLPT N3 · vocabulaire et kanji", description: "Les mots et les kanji du cours N3." },
  { id: "jlpt-n2", level: "N2", courseIds: ["n2"], name: "JLPT N2 · vocabulaire et kanji", description: "Les mots et les kanji du cours N2." },
  { id: "jlpt-n1", level: "N1", courseIds: ["n1"], name: "JLPT N1 · vocabulaire et kanji", description: "Les mots et les kanji clés du cours N1." },
];

const KANA_ONLY = /^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u;

type OfficialCard = { lemma: string; reading: string | null; meaning: string; kind: "mot" | "kanji" };

export function findOfficialDeck(id: string): OfficialDeck | undefined {
  return OFFICIAL_DECKS.find((deck) => deck.id === id);
}

// Les cartes du deck : d'abord les mots (dans l'ordre des leçons), puis les
// kanji. Un même lemme n'apparaît qu'une fois (le mot l'emporte sur le kanji).
export function officialDeckCards(deck: OfficialDeck): OfficialCard[] {
  const lessons = COURSES.filter((course) => deck.courseIds.includes(course.id)).flatMap((course) => course.lessons);
  const cards = new Map<string, OfficialCard>();

  for (const word of lessons.flatMap((lesson) => lesson.vocabulary ?? [])) {
    const lemma = stripMarks(word.ja);
    if (!cards.has(lemma)) {
      cards.set(lemma, { lemma, reading: word.reading && word.reading !== lemma ? word.reading : null, meaning: word.fr, kind: "mot" });
    }
  }

  // Un mot noté en kana (がくせい, parcours débutant) dont la forme en kanji
  // est aussi dans le deck (学生, lue がくせい) : en double, on garde le kanji.
  const kanjiReadings = new Set([...cards.values()].filter((card) => card.reading).map((card) => card.reading));
  for (const lemma of [...cards.keys()]) {
    if (KANA_ONLY.test(lemma) && kanjiReadings.has(lemma)) cards.delete(lemma);
  }
  const kanjiCards = lessons
    .flatMap((lesson) => lesson.kanji ?? [])
    .concat(lessons.flatMap((lesson) => (lesson.exercise.kind === "kanji" ? lesson.exercise.kanji : [])));
  for (const char of kanjiCards) {
    const entry = JLPT_KANJI.find((candidate) => candidate.kanji === char);
    if (!entry || cards.has(char)) continue;
    const readings = [...entry.onReadings, ...entry.kunReadings.map((reading) => reading.replace(/[.-]/g, ""))];
    cards.set(char, { lemma: char, reading: [...new Set(readings)].join("、") || null, meaning: entry.meaning, kind: "kanji" });
  }

  return [...cards.values()];
}
