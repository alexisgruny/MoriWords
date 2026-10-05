import { describe, expect, it } from "vitest";

import { COURSES } from "./courses";
import { stripMarks } from "./lessons";
import { sectionQuiz, vocabularyQuiz } from "./module-quiz";

const enriched = COURSES.filter((course) => course.id !== "debutant").flatMap((course) => course.lessons);

describe("exercices de fin de module", () => {
  it("gives every grammar part of the level courses at least one fill-in question", () => {
    for (const lesson of enriched) {
      lesson.sections.forEach((section, index) => {
        if ((section.examples ?? []).some((example) => example.ja.includes("["))) {
          expect(sectionQuiz(lesson, index).length, `${lesson.id} · ${section.title}`).toBeGreaterThan(0);
        }
      });
    }
  });

  it("builds valid questions: the answer among distinct choices, the blank filled by the answer", () => {
    for (const lesson of COURSES.flatMap((course) => course.lessons)) {
      const items = [...lesson.sections.flatMap((_, index) => sectionQuiz(lesson, index)), ...vocabularyQuiz(lesson)];
      for (const item of items) {
        expect(item.choices, item.id).toContain(item.answer);
        expect(new Set(item.choices).size, item.id).toBe(item.choices.length);
        expect(item.choices.length, item.id).toBeGreaterThanOrEqual(2);
        if (item.solution) {
          expect(item.prompt.replace("＿＿＿", item.answer), item.id).toBe(stripMarks(item.solution.ja));
        }
      }
    }
  });

  it("quizzes every word of the vocabulary module", () => {
    const lesson = enriched.find((candidate) => (candidate.vocabulary ?? []).length >= 3)!;
    expect(vocabularyQuiz(lesson).map((item) => item.prompt)).toEqual(lesson.vocabulary!.map((word) => word.ja));
  });
});
