// Nouveaux mots en révision : un nombre limité par jour (suivre le deck N5
// mettait 229 cartes à réviser d'un coup), et une phase de QCM pour les
// découvrir avant de les rappeler de mémoire. Logique pure, partagée par
// l'API et les pages de révision.

// Cartes jamais révisées qui entrent en révision chaque jour : 10 par défaut,
// réglable sur /compte parmi ces valeurs.
export const NEW_CARDS_PER_DAY = 10;
export const NEW_CARDS_CHOICES = [5, 10, 15, 20, 30] as const;

export function isNewCardsChoice(value: unknown): value is (typeof NEW_CARDS_CHOICES)[number] {
  return typeof value === "number" && (NEW_CARDS_CHOICES as readonly number[]).includes(value);
}

// Bonnes réponses d'affilée (répétitions SM-2) avant de passer du QCM au
// rappel : le mot seul, le sens en français à retrouver de mémoire.
export const QCM_REVIEWS = 2;

// Note SM-2 d'une réponse de QCM : juste = « Bien », fausse = « À revoir ».
export const QCM_CORRECT_QUALITY = 4;
export const QCM_WRONG_QUALITY = 1;

// Carte encore en découverte : QCM plutôt que rappel. Une erreur remet les
// répétitions à zéro (SM-2), donc la carte repasse en QCM.
export function isLearningCard(card: { repetitions: number; meaning?: string | null }): boolean {
  return card.repetitions < QCM_REVIEWS && Boolean(card.meaning);
}

// Garde toutes les cartes déjà vues, et seulement les `allowed` premières
// cartes jamais révisées (dans l'ordre reçu).
export function limitNewCards<T>(cards: T[], isNew: (card: T) => boolean, allowed: number): T[] {
  let left = Math.max(0, allowed);
  return cards.filter((card) => {
    if (!isNew(card)) return true;
    if (left === 0) return false;
    left -= 1;
    return true;
  });
}
