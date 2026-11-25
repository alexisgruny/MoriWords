import CONTEXT from "@/lib/decks/data/context-sentences.json";

// Phrase de contexte d'une carte : une phrase déjà traduite du site (exemple
// de leçon ou de grammaire, réplique) qui emploie le mot, conjugué ou non.
// Index préparé une fois (scripts/generate-context-sentences.mts) : aucun
// calcul ni appel à Claude pendant la révision.
export type ContextSentence = { ja: string; fr: string; surface: string };

const data = CONTEXT as unknown as {
  sentences: Array<[string, string]>;
  index: Record<string, Array<[number, string]>>;
};

// written : l'écriture en kanji d'un mot noté en kana (わたし → 私), essayée
// d'abord ; seed : choisit parmi les phrases du mot (une autre à chaque
// révision, mais stable pendant l'affichage d'une carte).
export function contextSentenceFor(lemma: string, written?: string | null, seed = 0): ContextSentence | null {
  for (const key of [written, lemma]) {
    const entries = key ? data.index[key.trim()] : undefined;
    if (!entries?.length) continue;
    const [position, surface] = entries[Math.abs(seed) % entries.length];
    const [ja, fr] = data.sentences[position];
    return { ja, fr, surface };
  }
  return null;
}
