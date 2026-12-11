import { hasKanji } from "@/lib/japanese/script";
import { getJapaneseTokenizer } from "@/lib/tokenizer/japanese-tokenizer";

// Lecture de la forme du dictionnaire d'un mot (食べる → たべる), en hiragana.
// Un mot ajouté depuis un texte gardait la lecture de la forme rencontrée
// (食べた → タベ, 頑張ろう → がんばろ), incompréhensible sous le lemme.
// null : pas de kanji, ou le dictionnaire ne découpe pas le mot proprement.
export async function dictionaryReading(lemma: string): Promise<string | null> {
  if (!hasKanji(lemma)) return null;
  const tokens = await getJapaneseTokenizer().tokenize(lemma);
  if (tokens.length === 0 || tokens.map((token) => token.surface).join("") !== lemma) return null;
  if (tokens.some((token) => !token.reading)) return null;
  return tokens.map((token) => token.reading).join("");
}
