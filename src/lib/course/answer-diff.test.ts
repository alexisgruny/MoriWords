import { describe, expect, it } from "vitest";

import { diffAnswers, similarity } from "./answer-diff";

describe("diffAnswers", () => {
  it("only marks the part that differs", () => {
    expect(diffAnswers("雪が降ります。", "雪が降っています。")).toEqual({
      given: [
        { text: "雪が降", changed: false },
        { text: "り", changed: true },
        { text: "ます。", changed: false },
      ],
      expected: [
        { text: "雪が降", changed: false },
        { text: "ってい", changed: true },
        { text: "ます。", changed: false },
      ],
    });
  });

  it("handles a wrong particle, a missing part and identical answers", () => {
    expect(diffAnswers("学校を行きます", "学校に行きます").given).toEqual([
      { text: "学校", changed: false },
      { text: "を", changed: true },
      { text: "行きます", changed: false },
    ]);
    expect(diffAnswers("食べます", "食べました").expected).toEqual([
      { text: "食べま", changed: false },
      { text: "した", changed: true },
    ]);
    expect(diffAnswers("ねこ", "ねこ").given).toEqual([{ text: "ねこ", changed: false }]);
  });

  it("does not split characters outside the basic plane", () => {
    expect(diffAnswers("𠮷田です", "𠮷川です").given[0]).toEqual({ text: "𠮷", changed: false });
  });
});

describe("similarity", () => {
  it("counts the shared start and end, ignoring the final full stop", () => {
    expect(similarity("あめがふっています", "あめがふっています。")).toBe(9);
    expect(similarity("あめがふります", "あめがふっています。")).toBe(6);
  });
});
