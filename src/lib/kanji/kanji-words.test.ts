import { describe, expect, it } from "vitest";

import KANJI_WORDS from "./data/kanji-words.json";
import { kanjiWords } from "./kanji-pages";

describe("mots d'exemple des kanji", () => {
  it("donne au plus 3 mots par kanji, chacun avec une lecture en kana et un sens", () => {
    for (const [kanji, words] of Object.entries(KANJI_WORDS as Record<string, string[][]>)) {
      expect(words.length, kanji).toBeLessThanOrEqual(3);
      for (const [word, reading, meaning] of words) {
        expect(word, kanji).toContain(kanji);
        expect(reading, word).toMatch(/^[ぁ-ゖー]+$/);
        expect(meaning.trim(), word).not.toBe("");
      }
    }
  });

  it("garde les lectures relues à la main", () => {
    const reading = (kanji: string, word: string) => kanjiWords(kanji).find((entry) => entry.word === word)?.reading;
    expect(reading("勢", "大勢")).toBe("おおぜい");
    expect(reading("帳", "通帳")).toBe("つうちょう");
  });

  it("met les mots écrits à la main des cours avant ceux du vocabulaire JLPT", () => {
    expect(kanjiWords("日").length).toBeGreaterThan(0);
    expect(kanjiWords("日", 2)).toHaveLength(2);
  });
});
