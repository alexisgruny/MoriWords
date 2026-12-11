import { describe, expect, it } from "vitest";

import { JLPT_KANJI, kanjiCardFields } from "./kanji";

const entry = (kanji: string) => {
  const found = JLPT_KANJI.find((candidate) => candidate.kanji === kanji);
  if (!found) throw new Error(kanji);
  return found;
};

// Carte d'un kanji : on'yomi principal · kun courant (okurigana entre parenthèses).
describe("kanjiCardFields", () => {
  it("donne l'on'yomi principal et le kun courant", () => {
    expect(kanjiCardFields(entry("食")).reading).toBe("ショク · た(べる)");
    expect(kanjiCardFields(entry("日")).reading).toBe("ニチ · ひ");
    expect(kanjiCardFields(entry("来")).reading).toBe("ライ · く(る)");
    expect(kanjiCardFields(entry("見")).reading).toBe("ケン · み(る)");
  });

  it("n'affiche qu'une lecture quand l'autre n'existe pas", () => {
    expect(kanjiCardFields(entry("気")).reading).toBe("キ");
    expect(kanjiCardFields(entry("込")).reading).toBe("こ(む)");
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
