import { describe, expect, it } from "vitest";

import { writtenFormOf } from "./written-form";

describe("writtenFormOf", () => {
  it("gives the kanji spelling of a beginner word noted in kana", () => {
    expect(writtenFormOf("がくせい")).toBe("学生");
    expect(writtenFormOf("せんせい")).toBe("先生");
  });

  it("leaves words already in kanji, unknown words and ambiguous readings alone", () => {
    expect(writtenFormOf("学生")).toBeNull();
    expect(writtenFormOf("あなた")).toBeNull();
    // 切る / 着る, 効果 / 硬貨 : on n'en choisit aucun.
    expect(writtenFormOf("きる")).toBeNull();
    expect(writtenFormOf("こうか")).toBeNull();
  });

  it("prefers the hand-written game words over the JLPT list", () => {
    expect(writtenFormOf("こうえん")).toBe("公園");
  });
});
