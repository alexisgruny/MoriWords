import { describe, expect, it } from "vitest";

import { isJapaneseCharacter, isTapDictionaryPath, textWindow, tokenAt } from "./tap";

describe("dictionnaire au toucher", () => {
  it("is offered on content pages, never where it would give the answer", () => {
    expect(isTapDictionaryPath("/grammaire/n5-wa-desu")).toBe(true);
    expect(isTapDictionaryPath("/lecons/n5")).toBe(true);
    expect(isTapDictionaryPath("/decks/reviser")).toBe(false);
    expect(isTapDictionaryPath("/paliers")).toBe(false);
    expect(isTapDictionaryPath("/jeux/tri")).toBe(false);
    expect(isTapDictionaryPath("/grammaires")).toBe(false);
  });

  it("finds the word under the touched character", () => {
    const text = "私は学生です。";
    const tokens = [{ surface: "私" }, { surface: "は" }, { surface: "学生" }, { surface: "です" }];
    expect(tokenAt(text, tokens, 2)?.surface).toBe("学生");
    expect(tokenAt(text, tokens, 3)?.surface).toBe("学生");
    expect(tokenAt(text, tokens, 0)?.surface).toBe("私");
    expect(tokenAt(text, tokens, 6)).toBeNull();
  });

  it("keeps a long text around the touched point", () => {
    const text = "あ".repeat(500);
    const window = textWindow(text, 400);
    expect(window.text).toHaveLength(200);
    expect(window.offset).toBe(100);
    expect(textWindow("短い", 1)).toEqual({ text: "短い", offset: 1 });
    expect(isJapaneseCharacter("学")).toBe(true);
    expect(isJapaneseCharacter("a")).toBe(false);
  });
});
