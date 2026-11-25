import { prisma } from "@/lib/db/prisma";
import { findOfficialDeck, officialDeckCards } from "@/lib/decks/official-decks";

// Mots que doit contenir la copie d'un deck officiel (null : deck personnel).
// Le contenu officiel change avec les leçons (doublons kana retirés…) ; une
// copie suivie avant garde ses anciennes cartes jusqu'à ce qu'on les retire.
export function officialLemmas(officialId: string | null | undefined): Set<string> | null {
  const official = officialId ? findOfficialDeck(officialId) : undefined;
  return official ? new Set(officialDeckCards(official).map((card) => card.lemma)) : null;
}

// Retire d'une copie officielle les cartes qui ne font plus partie du deck.
// Renvoie les identifiants retirés.
export async function pruneOfficialCopy(deck: {
  id: string;
  officialId: string | null;
  cards: { id: string; lemma: string }[];
}): Promise<Set<string>> {
  const wanted = officialLemmas(deck.officialId);
  if (!wanted) return new Set();
  const extra = deck.cards.filter((card) => !wanted.has(card.lemma)).map((card) => card.id);
  if (extra.length > 0) await prisma.card.deleteMany({ where: { deckId: deck.id, id: { in: extra } } });
  return new Set(extra);
}
