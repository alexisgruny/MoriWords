// Dernier deck choisi pour un ajout, gardé dans le navigateur pour ne pas le
// redemander à chaque fois. Simple confort : sans stockage, on redemande.

// Partagée par la page Kanji et le bouton d'ajout des exercices de kanji.
export const KANJI_DECK_KEY = "moriwords-kanji-deck";
// Bouton d'ajout des mots après une partie.
export const WORDS_DECK_KEY = "moriwords-words-deck";

export function rememberedDeck(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function rememberDeck(key: string, deckId: string) {
  try {
    window.localStorage.setItem(key, deckId);
  } catch {
    // Stockage indisponible (navigation privée, données bloquées).
  }
}
