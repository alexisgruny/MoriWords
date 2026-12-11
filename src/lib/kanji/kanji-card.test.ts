import { describe, expect, it } from "vitest";

import { JLPT_KANJI, kanjiCardFields } from "./kanji";

const entry = (kanji: string) => {
  const found = JLPT_KANJI.find((candidate) => candidate.kanji === kanji);
  if (!found) throw new Error(kanji);
  return found;
};

// Carte d'un kanji : le mot courant en entier (forme du dictionnaire), puis l'on'yomi.
describe("kanjiCardFields", () => {
  it("donne le mot courant en entier, puis l'on'yomi principal", () => {
    expect(kanjiCardFields(entry("食")).reading).toBe("たべる · ショク");
    expect(kanjiCardFields(entry("重")).reading).toBe("おもい · ジュウ");
    expect(kanjiCardFields(entry("日")).reading).toBe("ひ · ニチ");
    expect(kanjiCardFields(entry("来")).reading).toBe("くる · ライ");
    expect(kanjiCardFields(entry("見")).reading).toBe("みる · ケン");
  });

  it("n'affiche qu'une lecture quand l'autre n'existe pas", () => {
    expect(kanjiCardFields(entry("気")).reading).toBe("キ");
    expect(kanjiCardFields(entry("込")).reading).toBe("こむ");
  });

  it("garde le kanji et son sens", () => {
    const card = kanjiCardFields(entry("食"));
    expect(card.lemma).toBe("食");
    expect(card.meaning).toBe(entry("食").meaning);
  });

  it("a une lecture principale pour chaque kanji JLPT", () => {
    expect(JLPT_KANJI.filter((candidate) => !kanjiCardFields(candidate).reading)).toEqual([]);
  });
});
