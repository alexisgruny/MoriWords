// Dictionnaire au toucher : logique pure, partagée par la route /api/mot et
// le composant qui écoute les touchers (testable sans navigateur).

// Pages de contenu où toucher un mot japonais montre sa lecture et son sens.
// Pas les révisions, examens ni jeux : la bulle y donnerait la réponse.
export const TAP_DICTIONARY_PATHS = [
  "/lecons",
  "/parcours",
  "/grammaire",
  "/conjugaison",
  "/kanji",
  "/guides",
  "/repliques-anime",
  "/kana",
];

export function isTapDictionaryPath(pathname: string): boolean {
  return TAP_DICTIONARY_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

// Phrase envoyée au serveur : 200 caractères au plus, autour du point touché.
export const MAX_TAP_TEXT = 200;

export function textWindow(text: string, offset: number, max = MAX_TAP_TEXT): { text: string; offset: number } {
  if (text.length <= max) return { text, offset };
  const start = Math.min(Math.max(0, offset - Math.floor(max / 2)), text.length - max);
  return { text: text.slice(start, start + max), offset: offset - start };
}

const JAPANESE = /[ぁ-ヿ一-鿿々ー]/;

export function isJapaneseCharacter(character: string | undefined): boolean {
  return character !== undefined && JAPANESE.test(character);
}

// Le mot qui couvre la position touchée. Chaque mot est retrouvé dans le
// texte, dans l'ordre (la position de kuromoji commence à 1 et ne compte pas
// toujours comme JavaScript).
export function tokenAt<T extends { surface: string }>(text: string, tokens: T[], offset: number): T | null {
  let cursor = 0;
  for (const token of tokens) {
    const index = token.surface ? text.indexOf(token.surface, cursor) : -1;
    if (index < 0) continue;
    if (offset >= index && offset < index + token.surface.length) return token;
    cursor = index + token.surface.length;
  }
  return null;
}
