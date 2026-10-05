import { prisma } from "@/lib/db/prisma";

// Les decks officiels (copies liées aux leçons) ne se modifient pas : ni
// ajout, ni édition, ni suppression ou déplacement de carte, ni renommage.
// La révision, elle, reste possible.
export async function rejectIfOfficialDeck(deckId: string): Promise<Response | null> {
  const deck = await prisma.deck.findUnique({ where: { id: deckId }, select: { officialId: true } });
  if (deck?.officialId) {
    return Response.json({ error: "Ce deck officiel ne se modifie pas." }, { status: 403 });
  }
  return null;
}
