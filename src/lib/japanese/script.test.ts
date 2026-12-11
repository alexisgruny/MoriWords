import { describe, expect, it } from "vitest";

import { hasKanji, isKanaOnly, isStudyKanji, katakanaToHiragana } from "./script";

describe("isKanaOnly", () => {
  it("accepte hiragana, katakana, ー et le point ・ des noms composés", () => {
    expect(isKanaOnly("たべる")).toBe(true);
    expect(isKanaOnly("コーヒー")).toBe(true);
    expect(isKanaOnly("ジョン・スミス")).toBe(true);
    expect(isKanaOnly("ゝゞヽヾ")).toBe(true);
    expect(isKanaOnly("ㇰㇱ")).toBe(true); // petits katakana (aïnou)
  });

  // Normalisation NFKC avant le test.
  it("accepte les katakana demi-chasse, avec ｰ, ﾞ et ﾟ", () => {
    expect(isKanaOnly("ｺｰﾋｰ")).toBe(true);
    expect(isKanaOnly("ｶﾞｯﾂ")).toBe(true);
    expect(isKanaOnly("ﾊﾟﾝ･ﾔ")).toBe(true);
  });

  it("refuse ゛ et ゜ isolés, ゠ et le vide", () => {
    expect(isKanaOnly("゛")).toBe(false);
    expect(isKanaOnly("゜")).toBe(false);
    expect(isKanaOnly("゠")).toBe(false);
    expect(isKanaOnly("")).toBe(false);
  });

  it("refuse les kanji, 々, 〆, le romaji et la ponctuation", () => {
    expect(isKanaOnly("食べる")).toBe(false);
    expect(isKanaOnly("ひと々")).toBe(false);
    expect(isKanaOnly("〆")).toBe(false);
    expect(isKanaOnly("tokyo")).toBe(false);
    expect(isKanaOnly("たべる。")).toBe(false);
    expect(isKanaOnly("た べる")).toBe(false);
  });
});

describe("isStudyKanji", () => {
  it("accepte un idéogramme, du plan de base ou rare", () => {
    expect(isStudyKanji("漢")).toBe(true);
    expect(isStudyKanji("一")).toBe(true);
    expect(isStudyKanji("龯")).toBe(true);
    expect(isStudyKanji("㐀")).toBe(true); // Extension A
    expect(isStudyKanji("𠀋")).toBe(true); // Extension B (hors BMP)
  });

  // Écriture Han mais pas un kanji qu'on apprend.
  it("refuse 々, 〇, 〻, les radicaux et les chiffres de Suzhou", () => {
    expect(isStudyKanji("々")).toBe(false);
    expect(isStudyKanji("〇")).toBe(false);
    expect(isStudyKanji("〻")).toBe(false);
    expect(isStudyKanji("⼀")).toBe(false); // radical Kangxi U+2F00
    expect(isStudyKanji("〡")).toBe(false);
  });

  it("refuse 〆, les kana, le romaji, le vide et plus d'un caractère", () => {
    expect(isStudyKanji("〆")).toBe(false);
    expect(isStudyKanji("あ")).toBe(false);
    expect(isStudyKanji("ア")).toBe(false);
    expect(isStudyKanji("a")).toBe(false);
    expect(isStudyKanji("")).toBe(false);
    expect(isStudyKanji("漢字")).toBe(false);
  });
});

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
