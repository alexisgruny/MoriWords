import { isStudyKanji } from "@/lib/japanese/script";
import { KANA, type KanaEntry } from "@/lib/kana/kana";

import { STROKE_CHARACTERS } from "./stroke-characters";

// Tracés servis par le site (public/strokes, voir
// scripts/generate-stroke-data.mjs), nommés par code point hexadécimal.
export function strokeDataUrl(character: string): string {
  return `/strokes/${character.codePointAt(0)!.toString(16)}.json`;
}

const STROKES = new Set(STROKE_CHARACTERS);

// Le tracé existe-t-il ? Connu sans requête : la liste est générée avec
// public/strokes (kana et kanji JLPT).
export function hasStrokeData(character: string): boolean {
  return STROKES.has(character);
}

// Positions (en caractères) des kanji à dessiner dans un mot : ceux qui ont un
// tracé. Les autres (々, 〇, kanji hors JLPT) s'écrivent comme des kana.
export function kanjiToDraw(word: string): number[] {
  return [...word].flatMap((character, index) => (isStudyKanji(character) && hasStrokeData(character) ? [index] : []));
}

// Un caractère est « réussi » avec au plus une erreur de trait, sans avoir
// affiché le modèle ni l'animation (sinon c'est du recopiage : entraînement,
// non compté dans les statistiques).
const MAX_MISTAKES_FOR_SUCCESS = 1;

export type WritingResult = { mistakes: number; assisted: boolean };

export function isWritingSuccess(result: WritingResult): boolean {
  return !result.assisted && result.mistakes <= MAX_MISTAKES_FOR_SUCCESS;
}

// Kana à écrire : un seul caractère (les combinés comme きゃ s'écrivent avec
// deux kana déjà travaillés séparément).
export const WRITABLE_KANA: KanaEntry[] = KANA.filter((entry) => [...entry.kana].length === 1);
