import { prisma } from "@/lib/db/prisma";
import { NEW_CARDS_PER_DAY } from "@/lib/srs/new-cards";

// Début de la journée (fuseau du serveur, comme la série de jours).
function startOfDay(now: Date): Date {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  return start;
}

// Nouveaux mots encore permis aujourd'hui : la limite moins les cartes du
// compte révisées pour la première fois aujourd'hui (tous decks confondus).
export async function newCardsLeftToday(userId: string, now: Date = new Date()): Promise<number> {
  const start = startOfDay(now);
  const introduced = await prisma.card.count({
    where: {
      deck: { userId },
      reviewLogs: { some: { reviewedAt: { gte: start } }, none: { reviewedAt: { lt: start } } },
    },
  });
  return Math.max(0, NEW_CARDS_PER_DAY - introduced);
}
