import { describe, expect, it } from "vitest";

import { GRAMMAR_POINT_SECTIONS, lessonSectionFor } from "@/lib/grammar/point-sections";
import { grammarPoints } from "@/lib/grammar/points";

describe("GRAMMAR_POINT_SECTIONS", () => {
  it("only references existing grammar points", () => {
    const ids = new Set(grammarPoints.map((point) => point.id));
    expect(Object.keys(GRAMMAR_POINT_SECTIONS).filter((id) => !ids.has(id))).toEqual([]);
  });

  it("points to a lesson section that exists (titles renamed in a lesson break the link)", () => {
    expect(Object.keys(GRAMMAR_POINT_SECTIONS).filter((id) => !lessonSectionFor(id))).toEqual([]);
  });
});
