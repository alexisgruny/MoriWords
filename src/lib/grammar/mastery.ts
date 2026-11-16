import { prisma } from "@/lib/db/prisma";
import { JLPT_KANJI } from "@/lib/kanji/kanji";

import type { ExerciseSource } from "./exercises";

// Réussite par élément (kana, kanji, point de grammaire, forme de
// conjugaison), pour colorer les pages de référence : vert si acquis,
// orange si fragile, rouge si à revoir, rien si jamais essayé.
export type MasteryKind = "kana" | "kanji" | "grammar" | "conjugation";
export const MASTERY_KINDS: MasteryKind[] = ["kana", "kanji", "grammar", "conjugation"];

export type KanjiMarkValue = "known" | "unknown";

// mark : le choix de l'élève sur un kanji, qui passe avant ses résultats (total
// peut alors valoir 0).
export type MasteryStat = { total: number; correct: number; mark?: KanjiMarkValue };

const SOURCES: Record<MasteryKind, ExerciseSource[]> = {
  // Lire et écrire comptent tous les deux pour un kana ou un kanji.
  kana: ["kana", "kana-writing"],
  kanji: ["kanji", "kanji-reading", "kanji-writing"],
  grammar: ["grammar"],
  conjugation: ["conjugation"],
};

// Avant, une tentative de kanji enregistrait ses lectures plutôt que le
// caractère : on les ramène au kanji correspondant.
const kanjiByReadings = new Map(
  JLPT_KANJI.map((entry) => [[...entry.onReadings, ...entry.kunReadings].join("・"), entry.kanji]),
);

export async function getMastery(userId: string, kind: MasteryKind): Promise<Record<string, MasteryStat>> {
  const where = { userId, source: { in: SOURCES[kind] } };
  const [totals, corrects, marks] = await Promise.all([
    prisma.exerciseAttempt.groupBy({ by: ["focus"], where, _count: { _all: true } }),
    prisma.exerciseAttempt.groupBy({ by: ["focus"], where: { ...where, correct: true }, _count: { _all: true } }),
    kind === "kanji" ? prisma.kanjiMark.findMany({ where: { userId }, select: { kanji: true, known: true } }) : [],
  ]);

  const keyOf = (focus: string) => (kind === "kanji" ? (kanjiByReadings.get(focus) ?? focus) : focus);
  const items: Record<string, MasteryStat> = {};

  for (const row of totals) {
    const stat = (items[keyOf(row.focus)] ??= { total: 0, correct: 0 });
    stat.total += row._count._all;
  }

  for (const row of corrects) {
    const stat = items[keyOf(row.focus)];
    if (stat) {
      stat.correct += row._count._all;
    }
  }

  for (const { kanji, known } of marks) {
    (items[kanji] ??= { total: 0, correct: 0 }).mark = known ? "known" : "unknown";
  }

  return items;
}
