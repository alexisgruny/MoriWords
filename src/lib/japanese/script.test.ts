import { describe, expect, it } from "vitest";

import { hasKanji, katakanaToHiragana } from "./script";

describe("hasKanji", () => {
  it("détecte un kanji seul ou dans un mot mêlé de kana", () => {
    expect(hasKanji("漢")).toBe(true);
    expect(hasKanji("食べる")).toBe(true);
    expect(hasKanji("お茶")).toBe(true);
  });

  it("ignore les kana, le romaji et le texte vide", () => {
    expect(hasKanji("ひらがな")).toBe(false);
    expect(hasKanji("カタカナ")).toBe(false);
    expect(hasKanji("ｶﾀｶﾅ")).toBe(false);
    expect(hasKanji("tokyo")).toBe(false);
    expect(hasKanji("、。「」ー")).toBe(false);
    expect(hasKanji("")).toBe(false);
  });

  // Écriture Han d'Unicode : plus large que la plage 一-龯.
  it("compte 々, 〇, les kanji rares et hors du plan de base", () => {
    expect(hasKanji("々")).toBe(true);
    expect(hasKanji("〇")).toBe(true);
    expect(hasKanji("㐀")).toBe(true); // Extension A
    expect(hasKanji("𠀋")).toBe(true); // Extension B (hors BMP)
  });

  it("ne compte pas 〆, qui n'est pas de l'écriture Han", () => {
    expect(hasKanji("〆")).toBe(false);
  });

  it("donne le même résultat à chaque appel (pas d'état entre deux tests)", () => {
    expect(hasKanji("漢")).toBe(true);
    expect(hasKanji("漢")).toBe(true);
  });
});

describe("katakanaToHiragana", () => {
  it("convertit une lecture de kuromoji en hiragana", () => {
    expect(katakanaToHiragana("タベマシタ")).toBe("たべました");
    expect(katakanaToHiragana("トウキョウ")).toBe("とうきょう");
  });

  // Contrairement à wanakana, ー est gardé tel quel (pas changé en voyelle).
  it("garde le trait d'allongement ー", () => {
    expect(katakanaToHiragana("コーヒー")).toBe("こーひー");
  });

  it("convertit les bords de la plage ァ-ヶ, y compris ヴ, ヵ et ヶ", () => {
    expect(katakanaToHiragana("ァ")).toBe("ぁ");
    expect(katakanaToHiragana("ヴァイオリン")).toBe("ゔぁいおりん");
    expect(katakanaToHiragana("ヵヶ")).toBe("ゕゖ");
  });

  it("laisse intacts ce qui n'a pas d'équivalent ou n'est pas du katakana", () => {
    expect(katakanaToHiragana("ヷ")).toBe("ヷ");
    expect(katakanaToHiragana("・")).toBe("・");
    expect(katakanaToHiragana("ｶﾀｶﾅ")).toBe("ｶﾀｶﾅ");
    expect(katakanaToHiragana("ひらがな")).toBe("ひらがな");
    expect(katakanaToHiragana("漢字")).toBe("漢字");
    expect(katakanaToHiragana("tokyo")).toBe("tokyo");
  });

  it("convertit seulement les katakana d'un texte mêlé", () => {
    expect(katakanaToHiragana("東京タワーへ行く")).toBe("東京たわーへ行く");
  });
});
