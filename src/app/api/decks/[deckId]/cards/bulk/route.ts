import { z } from "zod";

import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { rejectIfOfficialDeck } from "@/lib/decks/official-guard";
import { findOwnedDeck } from "@/lib/decks/ownership";
import { MAX_CARDS_PER_BULK_ADD, MAX_LEMMA_LENGTH, MAX_MEANING_LENGTH } from "@/lib/security/input-limits";
import { limitByIp } from "@/lib/security/rate-limit";

const bodySchema = z.object({
  cards: z
    .array(
      z.object({
        lemma: z.string().trim().min(1).max(MAX_LEMMA_LENGTH),
        reading: z.string().trim().max(MAX_MEANING_LENGTH).nullish(),
        meaning: z.string().trim().min(1).max(MAX_MEANING_LENGTH),
      }),
    )
    .min(1)
    .max(MAX_CARDS_PER_BULK_ADD),
});

// Ajoute d'un coup des mots dont le sens est déjà connu (une leçon, une liste de
// kanji) : aucun appel à Claude. Les mots déjà dans le deck restent tels quels,
// avec leur progression.
export async function POST(request: Request, { params }: { params: Promise<{ deckId: string }> }) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  const limited = await limitByIp(request, "claude");
  if (limited) {
    return limited;
  }

  try {
    const { deckId } = await params;
    const parsed = bodySchema.safeParse(await request.json().catch(() => null));

    if (!parsed.success) {
      return Response.json({ error: "La liste de mots est invalide." }, { status: 400 });
    }

    if (!(await findOwnedDeck(deckId, user.id))) {
      return Response.json({ error: "Deck introuvable." }, { status: 404 });
    }

    const locked = await rejectIfOfficialDeck(deckId);
    if (locked) {
      return locked;
    }

    const { count } = await prisma.card.createMany({
      data: parsed.data.cards.map((card) => ({
        deckId,
        lemma: card.lemma,
        reading: card.reading || null,
        meaning: card.meaning,
        sourceLanguage: "ja",
        targetLanguage: "fr",
      })),
      skipDuplicates: true,
    });

    return Response.json({ added: count }, { status: 201 });
  } catch (error) {
    console.error("Failed to bulk add cards:", error);
    return Response.json({ error: "Impossible d'ajouter ces mots au deck." }, { status: 500 });
  }
}
