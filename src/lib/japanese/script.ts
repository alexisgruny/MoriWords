// Écritures du japonais : détection des kanji et conversion des kana.
// Point d'entrée unique pour éviter des définitions divergentes d'un fichier
// à l'autre.

// Écriture Han d'Unicode : compte 々, 〇 et les kanji rares, pas 〆.
const HAN = /\p{Script=Han}/u;

export function hasKanji(text: string): boolean {
  return HAN.test(text);
}

// Un seul caractère, kanji qu'on apprend : idéogramme Han (catégorie Lo).
// Exclut 々 et 〻 (Lm), 〇 et les chiffres de Suzhou (Nl), les radicaux (So).
const STUDY_KANJI = /^(?=\p{Lo})\p{Script=Han}$/u;

export function isStudyKanji(char: string): boolean {
  return STUDY_KANJI.test(char);
}

// Texte écrit seulement en kana : hiragana, katakana, ー et le point ・ des
// noms composés. NFKC d'abord : les demi-chasses (ｺｰﾋｰ) comptent, ゛ et ゜
// isolés non. Copie alignée dans scripts/generate-jlpt-vocabulary.mjs.
const KANA_ONLY = /^[\p{Script=Hiragana}\p{Script=Katakana}ー・]+$/u;

export function isKanaOnly(text: string): boolean {
  return KANA_ONLY.test(text.normalize("NFKC"));
}

// Katakana → hiragana, caractère par caractère (ァ-ヶ, décalage de 0x60).
// Garde ー tel quel et ne touche ni au romaji ni aux demi-chasses :
// différent de toHiragana de wanakana, qui change ー en voyelle.
export function katakanaToHiragana(text: string): string {
  return text.replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));
}
