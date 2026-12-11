import { prisma } from "@/lib/db/prisma";
import { PLATFORMS, type Platform } from "@/lib/platform/detect";

const DAY_MS = 24 * 60 * 60 * 1000;
const utcDay = (date: Date) => date.toISOString().slice(0, 10);

// Note qu'un compte a utilisé le site depuis ce type d'appareil aujourd'hui
// (au plus une ligne par jour : rejouer l'appel ne change rien).
export async function recordPlatformVisit(userId: string, platform: Platform, now: Date = new Date()) {
  const day = utcDay(now);
  await prisma.platformVisit.upsert({
    where: { userId_platform_day: { userId, platform, day } },
    create: { userId, platform, day },
    update: {},
  });
}

export type PlatformStats = Record<Platform, { last7Days: number; last30Days: number }>;

// Comptes actifs par type d'appareil sur 7 et 30 jours. Un même compte peut
// compter dans plusieurs colonnes (ordinateur le soir, appli dans le train).
export async function getPlatformStats(now: Date = new Date()): Promise<PlatformStats> {
  const since30 = utcDay(new Date(now.getTime() - 29 * DAY_MS));
  const since7 = utcDay(new Date(now.getTime() - 6 * DAY_MS));
  const visits = await prisma.platformVisit.findMany({
    where: { day: { gte: since30 } },
    select: { userId: true, platform: true, day: true },
  });

  const stats = Object.fromEntries(
    PLATFORMS.map((platform) => [platform, { last7Days: 0, last30Days: 0 }]),
  ) as PlatformStats;

  for (const platform of PLATFORMS) {
    const rows = visits.filter((visit) => visit.platform === platform);
    stats[platform].last30Days = new Set(rows.map((visit) => visit.userId)).size;
    stats[platform].last7Days = new Set(rows.filter((visit) => visit.day >= since7).map((visit) => visit.userId)).size;
  }

  return stats;
}
