import { describe, expect, it } from "vitest";

import { JLPT_WORDS } from "@/lib/difficulty/jlpt-vocabulary";
import { findUnknownWords } from "@/lib/spellcheck/check-french";
import JLPT_MEANINGS from "./data/jlpt-meanings.json";
import { jlptWordVariants } from "./jlpt-word-variants";
import { lookupLocalMeaning } from "./local-dictionary";

const meanings = JLPT_MEANINGS as Record<string, string>;

describe("variantes des entrées JLPT", () => {
  it("découpe les écritures multiples en mots réels", () => {
    expect(jlptWordVariants("キロ; キログラム")).toEqual(["キロ", "キログラム"]);
    expect(jlptWordVariants("叩[たた]く")).toEqual(["叩く", "たたく"]);
    expect(jlptWordVariants("回る、回す")).toEqual(["回る", "回す"]);
    expect(jlptWordVariants("スーパー (マーケット)")).toEqual(["スーパー", "スーパーマーケット"]);
    expect(jlptWordVariants("食べる")).toEqual(["食べる"]);
  });
});

describe("sens générés du vocabulaire JLPT N5 à N3", () => {
  it("couvrent presque tout le vocabulaire N5 à N3", () => {
    const words = Object.entries(JLPT_WORDS)
      .filter(([, level]) => level === "N5" || level === "N4" || level === "N3")
      .flatMap(([word]) => jlptWordVariants(word));
    const missing = words.filter((word) => !meanings[word]);
    expect(missing.length / words.length).toBeLessThan(0.01);
  });

  it("restent courts", () => {
    expect(Object.entries(meanings).filter(([, meaning]) => meaning.length > 60)).toEqual([]);
  });

  it("passent après les sens écrits à la main", () => {
    // 旅館 : sens du vocabulaire des cours, prioritaire sur le sens généré.
    expect(lookupLocalMeaning("旅館")?.explanation).toContain("cours");
  });

  it("n'ont pas de mots inconnus du correcteur (anglais resté tel quel)", () => {
    // Relu à la main (octobre 2026) : seuls ces emprunts et noms propres restent.
    const accepted = new Set(["cola", "radio-cassette", "nori", "soba", "Ginza", "mi-mois", "tempura", "mi-parcours"]);
    const unknown = Object.values(meanings)
      .flatMap((meaning) => findUnknownWords(meaning))
      .filter((word) => !accepted.has(word));
    expect(unknown).toEqual([]);
  });

  it("gardent les corrections faites à la relecture", () => {
    expect(meanings["よろしく"]).toBe("enchanté, merci d'avance");
    expect(meanings["タオル"]).toBe("serviette");
  });
});
