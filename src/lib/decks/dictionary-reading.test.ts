import { describe, expect, it } from "vitest";

import { dictionaryReading } from "./dictionary-reading";

// Vrai dictionnaire kuromoji (chargé une fois) : lecture de la forme du
// dictionnaire, pas de la forme rencontrée dans le texte.
describe("dictionaryReading", () => {
  it("lit la forme du dictionnaire des verbes et adjectifs", async () => {
    expect(await dictionaryReading("食べる")).toBe("たべる");
    expect(await dictionaryReading("頑張る")).toBe("がんばる");
    expect(await dictionaryReading("高い")).toBe("たかい");
    expect(await dictionaryReading("勉強")).toBe("べんきょう");
  });

  it("ne renvoie rien pour un mot sans kanji ou vide", async () => {
    expect(await dictionaryReading("たべる")).toBeNull();
    expect(await dictionaryReading("")).toBeNull();
  });
});
