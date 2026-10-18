import { prisma } from "@/lib/db/prisma";
import { NEW_CARDS_PER_DAY } from "@/lib/srs/new-cards";

// Limite du compte (réglée sur /compte), 10 par défaut.
export async function newCardsPerDay(userId: string): Promise<number> {
  const account = await prisma.user.findUnique({ where: { id: userId }, select: { newCardsPerDay: true } });
  return account?.newCardsPerDay ?? NEW_CARDS_PER_DAY;
}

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
  const [limit, introduced] = await Promise.all([
    newCardsPerDay(userId),
    prisma.card.count({
      where: {
        deck: { userId },
        reviewLogs: { some: { reviewedAt: { gte: start } }, none: { reviewedAt: { lt: start } } },
      },
    }),
  ]);
  return Math.max(0, limit - introduced);
}
