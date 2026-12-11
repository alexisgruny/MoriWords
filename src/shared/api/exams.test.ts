import { describe, expect, it } from "vitest";

import { buildExam, gradeExam } from "@/lib/exams/build-exam";

import { examStatusesResponseSchema, gradedExamResponseSchema, startedExamResponseSchema } from "./exams";

describe("schémas des examens", () => {
  it("accepte un examen réel et sa correction", () => {
    const exam = buildExam("N5", 42);
    expect(() => startedExamResponseSchema.parse({ attemptId: "a1", questions: exam.questions })).not.toThrow();
    const graded = { ...gradeExam(exam, exam.answers), answers: exam.answers };
    expect(gradedExamResponseSchema.parse(graded)).toEqual(graded);
  });

  it("accepte l'état des paliers", () => {
    const levels = [
      {
        level: "N5",
        passed: false,
        bestScore: null,
        total: null,
        inProgress: false,
        retryAt: null,
        parts: [
          { id: "N5-p1", title: "Partie 1", lessonCount: 5, passed: true, bestScore: 18, total: 20, inProgress: false },
        ],
      },
    ];
    expect(examStatusesResponseSchema.parse({ levels }).levels).toEqual(levels);
  });

  it("refuse un niveau inconnu ou une question sans choix", () => {
    const status = { level: "N6", passed: false, bestScore: null, total: null, inProgress: false, retryAt: null };
    expect(examStatusesResponseSchema.safeParse({ levels: [{ ...status, parts: [] }] }).success).toBe(false);
    expect(
      startedExamResponseSchema.safeParse({
        attemptId: "a1",
        questions: [{ category: "grammaire", prompt: "?", choicesLang: "fr" }],
      }).success,
    ).toBe(false);
  });
});
