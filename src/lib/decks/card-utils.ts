import { shuffle } from "@/lib/shuffle";

// Forme brute d'une carte telle qu'elle arrive depuis le client, avant nettoyage.
type CardPayload = {
  lemma: string;
  surface?: string | null;
  reading?: string | null;
  meaning?: string | null;
};

// Nettoie les champs d'une carte : enlève les espaces inutiles et transforme
// les chaînes vides en null pour garder la base de données propre.
export function normalizeCardPayload(input: CardPayload) {
  const lemma = input.lemma.trim();

  return {
    lemma,
    surface: normalizeNullable(input.surface),
    reading: normalizeNullable(input.reading),
    meaning: normalizeNullable(input.meaning),
  };
}

// Transforme une valeur optionnelle en chaîne nettoyée, ou en null si elle est vide.
function normalizeNullable(value: string | null | undefined) {
  if (typeof value !== "string") {
    return null;
  }

  const cleaned = value.trim();
  return cleaned.length > 0 ? cleaned : null;
}

// Construit les choix du mode quiz : la bonne réponse mélangée avec jusqu'à
// (optionCount - 1) leurres distincts pris dans distractorPool. Peut renvoyer
// moins de optionCount choix si le pool de leurres est insuffisant (jamais
// de doublon ni de leurre identique à la bonne réponse).
export function buildQuizChoices(
  correctMeaning: string,
  distractorPool: string[],
  optionCount = 4,
): string[] {
  const uniqueDistractors = Array.from(
    new Set(distractorPool.filter((meaning) => meaning !== correctMeaning)),
  );
  const chosenDistractors = shuffle(uniqueDistractors).slice(0, optionCount - 1);

  return shuffle([correctMeaning, ...chosenDistractors]);
}

// Deux sens qui partagent un mot (« voir, regarder » et « regarder ») feraient
// deux bonnes réponses dans un QCM.
function meaningParts(meaning: string): string[] {
  return meaning
    .toLowerCase()
    .split(/[,;/()]/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

export function meaningsOverlap(a: string, b: string): boolean {
  const parts = new Set(meaningParts(a));
  return meaningParts(b).some((part) => parts.has(part));
}

// Garde dans l'ordre des sens distincts entre eux et de la bonne réponse.
export function pickDistinctMeanings(candidates: string[], answer: string, count: number): string[] {
  const picked: string[] = [];
  for (const candidate of candidates) {
    if (picked.length === count) break;
    if (!meaningsOverlap(candidate, answer) && !picked.some((other) => meaningsOverlap(candidate, other))) picked.push(candidate);
  }
  return picked;
}

// Les 3 leurres d'un QCM : ceux qui ressemblent à la réponse (quiz-lures), puis
// d'autres sens du deck ou du compte si ça ne suffit pas.
export function completeLures(lures: string[], pool: string[], answer: string, count = 3): string[] {
  return pickDistinctMeanings([...lures, ...shuffle(pool)], answer, count);
}

// Où en est une carte dans l'apprentissage : jamais révisée, en cours, ou
// "maîtrisée" (intervalle de révision d'au moins 3 semaines).
export type CardStatus = "new" | "learning" | "mature";

export const MATURE_INTERVAL_DAYS = 21;

export function getCardStatus(card: {
  repetitions?: number | null;
  interval?: number | null;
  _count?: { reviewLogs: number };
}): CardStatus {
  // Une carte ratée voit ses répétitions remises à 0 : le nombre de révisions
  // enregistrées est plus fiable que les répétitions pour savoir si elle a déjà été vue.
  const hasBeenReviewed = card._count ? card._count.reviewLogs > 0 : Boolean(card.repetitions);

  if (!hasBeenReviewed) {
    return "new";
  }

  return card.repetitions && (card.interval ?? 0) >= MATURE_INTERVAL_DAYS ? "mature" : "learning";
}

// Les mots qui posent le plus de problèmes : cartes déjà révisées dont le
// facteur de facilité SM-2 est le plus bas (il baisse à chaque mauvaise
// réponse), du plus difficile au moins difficile.
export function pickHardestCards<T extends { repetitions?: number | null; easeFactor?: number | null; _count?: { reviewLogs: number } }>(
  cards: T[],
  limit: number,
): T[] {
  return cards
    .filter((card) => (card._count?.reviewLogs ?? 0) > 0 && typeof card.easeFactor === "number")
    .sort((a, b) => (a.easeFactor as number) - (b.easeFactor as number))
    .slice(0, limit);
}

// Le plancher de facilité SM-2 (voir scheduleReview) : une carte n'y tombe
// qu'après plusieurs échecs consécutifs, jamais après une seule mauvaise réponse.
const LEECH_EASE_THRESHOLD = 1.3;

// En dessous de ce nombre de révisions, le plancher peut être atteint par
// hasard trop tôt pour être un vrai signal de mot à problème ("leech").
const LEECH_MIN_REVIEWS = 2;

// Un mot qui résiste : sa facilité est tombée au plancher SM-2 après au moins
// quelques révisions. Sert à le signaler pour un travail ciblé, plutôt que de
// le laisser se représenter indéfiniment sans qu'on s'en aperçoive.
export function isLeechCard(card: { easeFactor?: number | null; _count?: { reviewLogs: number } }): boolean {
  return (
    typeof card.easeFactor === "number" &&
    card.easeFactor <= LEECH_EASE_THRESHOLD &&
    (card._count?.reviewLogs ?? 0) >= LEECH_MIN_REVIEWS
  );
}
