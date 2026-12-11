// Types partagés entre les différentes pages du site (front-end), pour ne
// pas redéfinir la même forme de données plusieurs fois.
import type { JLPTLevel } from "@/lib/difficulty/classify";

// Un texte source déjà analysé, tel qu'affiché dans l'historique.
export type SourceTextSummary = {
  id: string;
  content: string;
  title: string | null;
  createdAt: string;
  origin?: string | null;
  category?: string | null;
};

// Une carte telle que renvoyée avec la liste des decks (sans le détail des occurrences).
export type DeckCard = {
  id: string;
  lemma: string;
  reading?: string | null;
  meaning?: string | null;
  dueAt?: string | null;
  // Répétitions SM-2 réussies d'affilée (QCM tant qu'il y en a moins de 2).
  repetitions?: number;
  // reviewLogs à 0 : mot jamais révisé (quota de nouveaux mots du jour).
  _count?: { reviewLogs: number };
  // Écriture en kanji d'un mot noté en kana (がくせい → 学生), si connue.
  written?: string | null;
};

// Un deck avec toutes ses cartes.
export type DeckSummary = {
  id: string;
  name: string;
  description?: string | null;
  // Deck officiel JLPT suivi (contenu non modifiable), sinon null.
  officialId?: string | null;
  cards: DeckCard[];
};

// Une carte avec la liste des textes où le mot a été rencontré (pour le
// mode d'entraînement "Contexte" et la gestion des cartes d'un deck).
export type DeckCardWithOccurrences = {
  id: string;
  lemma: string;
  reading?: string | null;
  meaning?: string | null;
  // État de répétition espacée (SM-2) de la carte, pour la page des mots et les stats.
  repetitions?: number;
  interval?: number;
  easeFactor?: number;
  dueAt?: string | null;
  createdAt?: string;
  _count?: { reviewLogs: number };
  occurrences: Array<{ id: string; sourceText: { id: string; title: string | null; content: string } | null }>;
  // Phrases d'exemple simples générées à l'ajout du mot au deck.
  examples?: CardExampleSentence[];
  // Phrase déjà traduite du site qui emploie le mot (voir context-sentences.ts).
  context?: CardContext | null;
};

// Phrase de contexte d'une carte : japonais, traduction, et forme du mot dans
// la phrase (à surligner).
export type CardContext = { ja: string; fr: string; surface: string };

// Une phrase d'exemple d'une carte : japonais, lecture en hiragana et traduction.
type CardExampleSentence = {
  id: string;
  japanese: string;
  reading: string | null;
  translation: string;
};

// Une carte due, avec le deck auquel elle appartient (pour la page « Réviser
// tout », qui enchaîne les cartes dues de tous les decks sans les séparer).
export type DueCard = {
  id: string;
  deckId: string;
  deck: { id: string; name: string };
  context?: CardContext | null;
  lemma: string;
  reading?: string | null;
  meaning?: string | null;
  repetitions: number;
  interval: number;
  easeFactor: number;
  dueAt: string;
  // Écriture en kanji d'un mot noté en kana (がくせい → 学生), si connue.
  written?: string | null;
  // Pièges du QCM : sens de mots ou de kanji qui ressemblent à celui-ci.
  lures?: string[];
};

// Les statistiques de révision d'un deck.
export type DeckStats = {
  totalCards: number;
  dueCards: number;
  totalReviews: number;
  successRate: number | null;
  recentReviews: Array<{ id: string; lemma: string; quality: number; reviewedAt: string }>;
};

// Un mot du vocabulaire global, avec son nombre d'occurrences.
export type VocabularyEntry = {
  lemma: string;
  occurrenceCount: number;
  reading?: string | null;
  partOfSpeech?: string | null;
  difficulty?: JLPTLevel;
};

// Le résultat d'une traduction renvoyé par l'API.
export type TranslationResult = {
  translation: string;
  explanation: string;
  difficulty: JLPTLevel;
};
