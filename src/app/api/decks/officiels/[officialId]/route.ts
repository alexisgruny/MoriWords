import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { findOfficialDeck, officialDeckCards } from "@/lib/decks/official-decks";
import { limitUserWrites } from "@/lib/security/rate-limit";

// Suivre un deck officiel : crée (ou met à jour) la copie liée de
// l'utilisateur, puis renvoie son identifiant pour réviser. La copie suit le
// contenu des leçons : cartes ajoutées, sens et lectures mis à jour, cartes
// retirées ; la progression des cartes conservées ne bouge pas.
export async function POST(request: Request, { params }: { params: Promise<{ officialId: string }> }) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  const official = findOfficialDeck((await params).officialId);
  if (!official) {
    return Response.json({ error: "Deck officiel introuvable." }, { status: 404 });
  }

  const writesLimited = await limitUserWrites(user.id);
  if (writesLimited) {
    return writesLimited;
  }

  try {
    const cards = officialDeckCards(official);
    const deck = await prisma.deck.upsert({
      where: { userId_officialId: { userId: user.id, officialId: official.id } },
      create: { userId: user.id, officialId: official.id, name: official.name, description: official.description },
      update: { name: official.name, description: official.description },
      select: { id: true },
    });

    const existing = await prisma.card.findMany({
      where: { deckId: deck.id },
      select: { id: true, lemma: true, reading: true, meaning: true },
    });
    const byLemma = new Map(existing.map((card) => [card.lemma, card]));
    const wanted = new Set(cards.map((card) => card.lemma));

    await prisma.$transaction([
      prisma.card.createMany({
        data: cards
          .filter((card) => !byLemma.has(card.lemma))
          .map((card) => ({ deckId: deck.id, lemma: card.lemma, reading: card.reading, meaning: card.meaning })),
        skipDuplicates: true,
      }),
      ...cards.flatMap((card) => {
        const current = byLemma.get(card.lemma);
        return current && (current.meaning !== card.meaning || current.reading !== card.reading)
          ? [prisma.card.update({ where: { id: current.id }, data: { meaning: card.meaning, reading: card.reading } })]
          : [];
      }),
      prisma.card.deleteMany({
        where: {
          deckId: deck.id,
          id: { in: existing.filter((card) => !wanted.has(card.lemma)).map((card) => card.id) },
        },
      }),
    ]);

    return Response.json({ deckId: deck.id, cardCount: cards.length });
  } catch (error) {
    console.error("Failed to follow official deck:", error);
    return Response.json({ error: "Impossible d'ouvrir ce deck officiel." }, { status: 500 });
  }
}
