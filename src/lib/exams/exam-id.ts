import type { GrammarLevel } from "@/lib/grammar/points";

// Identifiant d'un examen, rangé tel quel dans ExamAttempt.level : « N5 » pour
// le palier complet, « N5-p2 » pour l'examen de la 2e partie du cours N5
// (après chaque groupe de leçons). Module léger, utilisable dans le navigateur.
export type ExamRef = { level: GrammarLevel; part: number | null };

const EXAM_ID = /^(N[1-5])(?:-p([1-9]))?$/;

export function parseExamId(value: unknown): ExamRef | null {
  if (typeof value !== "string") return null;
  const match = EXAM_ID.exec(value);
  if (!match) return null;
  return { level: match[1] as GrammarLevel, part: match[2] ? Number(match[2]) : null };
}

export function examIdOf(ref: ExamRef): string {
  return ref.part === null ? ref.level : `${ref.level}-p${ref.part}`;
}
