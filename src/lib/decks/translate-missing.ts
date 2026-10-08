import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db/prisma";
import { autoTranslateLemma } from "@/lib/decks/auto-translate";

// Petits lots : chaque appel reste court (limite de durée des fonctions
// serverless) ; le client enchaîne les appels jusqu'à ce qu'il n'en reste plus.
const BATCH_SIZE = 10;
const CONCURRENCY = 5;

const withoutMeaning = { OR: [{ meaning: null }, { meaning: "" }] };

export type TranslateMissingResult = { translated: number; failedIds: string[]; remaining: number };

// Donne un sens aux cartes sans sens qui correspondent à `scope` (un deck, ou
// tous les decks modifiables d'un compte). Ne touche jamais une carte qui a
// déjà un sens ; excludeIds = cartes déjà tentées sans succès.
export async function translateMissingBatch(
  scope: Prisma.CardWhereInput,
  excludeIds: string[],
): Promise<TranslateMissingResult> {
  const batch = await prisma.card.findMany({
    where: { ...scope, ...withoutMeaning, id: { notIn: excludeIds } },
    orderBy: { createdAt: "asc" },
    take: BATCH_SIZE,
    select: { id: true, lemma: true },
  });

  let translated = 0;
  const failedIds: string[] = [];

  for (let index = 0; index < batch.length; index += CONCURRENCY) {
    await Promise.all(
      batch.slice(index, index + CONCURRENCY).map(async (card) => {
        const meaning = await autoTranslateLemma(card.lemma);

        if (!meaning) {
          failedIds.push(card.id);
          return;
        }

        // Ne remplit que si le sens est toujours vide : n'écrase jamais une
        // modification faite entre-temps.
        const result = await prisma.card.updateMany({
          where: { id: card.id, ...withoutMeaning },
          data: { meaning },
        });

        translated += result.count;
      }),
    );
  }

  const remaining = await prisma.card.count({
    where: { ...scope, ...withoutMeaning, id: { notIn: [...excludeIds, ...failedIds] } },
  });

  return { translated, failedIds, remaining };
}
