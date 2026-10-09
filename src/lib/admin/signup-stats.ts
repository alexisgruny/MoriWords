import { prisma } from "@/lib/db/prisma";

// Effet des posts (LinkedIn, Reddit…) : combien s'inscrivent, combien font
// vraiment quelque chose le premier jour, combien reviennent. Les visites
// (PlatformVisit) ne sont notées que depuis le 2026-10-08 : le retour des
// comptes plus anciens est sous-estimé.

const DAY_MS = 24 * 60 * 60 * 1000;
export const SIGNUP_WINDOW_DAYS = 30;

const utcDay = (date: Date) => date.toISOString().slice(0, 10);
const addDays = (day: string, days: number) => utcDay(new Date(Date.parse(`${day}T00:00:00Z`) + days * DAY_MS));

export type SignupInput = {
  id: string;
  createdAt: Date;
  // Première carte, leçon terminée ou exercice : la première vraie action.
  firstActionAt: Date | null;
  // Jours UTC (AAAA-MM-JJ) où le compte a ouvert le site.
  visitDays: string[];
};

// Part d'un groupe : « eligible » ne compte que les comptes assez anciens
// pour avoir pu le faire (un inscrit d'hier ne peut pas être revenu à J+7).
export type Rate = { count: number; eligible: number };

export type SignupStats = {
  total: number;
  daily: Array<{ day: string; signups: number }>;
  activated: Rate;
  returnedLaterDay: Rate;
  returnedAfter7Days: Rate;
};

export function computeSignupStats(users: SignupInput[], now: Date = new Date()): SignupStats {
  const today = utcDay(now);
  const firstDay = addDays(today, -(SIGNUP_WINDOW_DAYS - 1));
  const counts = new Map<string, number>();
  const activated: Rate = { count: 0, eligible: 0 };
  const returnedLaterDay: Rate = { count: 0, eligible: 0 };
  const returnedAfter7Days: Rate = { count: 0, eligible: 0 };

  for (const user of users) {
    const signupDay = utcDay(user.createdAt);
    counts.set(signupDay, (counts.get(signupDay) ?? 0) + 1);

    activated.eligible += 1;
    if (user.firstActionAt && user.firstActionAt.getTime() - user.createdAt.getTime() <= DAY_MS) {
      activated.count += 1;
    }

    if (signupDay < today) {
      returnedLaterDay.eligible += 1;
      if (user.visitDays.some((day) => day > signupDay)) returnedLaterDay.count += 1;
    }

    const day7 = addDays(signupDay, 7);
    if (day7 <= today) {
      returnedAfter7Days.eligible += 1;
      if (user.visitDays.some((day) => day >= day7)) returnedAfter7Days.count += 1;
    }
  }

  const daily = Array.from({ length: SIGNUP_WINDOW_DAYS }, (_, index) => {
    const day = addDays(firstDay, index);
    return { day, signups: counts.get(day) ?? 0 };
  });

  return { total: users.length, daily, activated, returnedLaterDay, returnedAfter7Days };
}

// Inscrits des 30 derniers jours, sans le compte du propriétaire.
export async function getSignupStats(now: Date = new Date()): Promise<SignupStats> {
  const since = new Date(Date.parse(`${addDays(utcDay(now), -(SIGNUP_WINDOW_DAYS - 1))}T00:00:00Z`));
  const ownerEmail = process.env.OWNER_EMAIL?.trim().toLowerCase();

  const users = await prisma.user.findMany({
    where: { createdAt: { gte: since }, ...(ownerEmail ? { email: { not: ownerEmail, mode: "insensitive" } } : {}) },
    select: { id: true, createdAt: true },
  });

  return computeSignupStats(await loadSignupInputs(users), now);
}

// Première action et jours de visite de chaque compte (4 requêtes en tout).
export async function loadSignupInputs(users: Array<{ id: string; createdAt: Date }>): Promise<SignupInput[]> {
  const ids = users.map((user) => user.id);

  if (ids.length === 0) {
    return [];
  }

  const [cardRows, lessonRows, exerciseRows, visits] = await Promise.all([
    // Une ligne par compte (première carte) plutôt que toutes ses cartes.
    prisma.$queryRaw<Array<{ userId: string; first: Date }>>`
      SELECT d."userId" AS "userId", min(c."createdAt") AS first
      FROM "Card" c JOIN "Deck" d ON d.id = c."deckId"
      WHERE d."userId" = ANY(${ids})
      GROUP BY d."userId"`,
    prisma.lessonProgress.groupBy({ by: ["userId"], where: { userId: { in: ids } }, _min: { completedAt: true } }),
    prisma.exerciseAttempt.groupBy({ by: ["userId"], where: { userId: { in: ids } }, _min: { createdAt: true } }),
    prisma.platformVisit.findMany({ where: { userId: { in: ids } }, select: { userId: true, day: true } }),
  ]);

  const firstAction = new Map<string, Date>();
  const keepEarliest = (userId: string | null, date: Date | null) => {
    if (!userId || !date) return;
    const current = firstAction.get(userId);
    if (!current || date < current) firstAction.set(userId, date);
  };
  cardRows.forEach((row) => keepEarliest(row.userId, row.first));
  lessonRows.forEach((row) => keepEarliest(row.userId, row._min.completedAt));
  exerciseRows.forEach((row) => keepEarliest(row.userId, row._min.createdAt));

  const visitDays = new Map<string, string[]>();
  for (const visit of visits) {
    visitDays.set(visit.userId, [...(visitDays.get(visit.userId) ?? []), visit.day]);
  }

  return users.map((user) => ({
    id: user.id,
    createdAt: user.createdAt,
    firstActionAt: firstAction.get(user.id) ?? null,
    visitDays: visitDays.get(user.id) ?? [],
  }));
}
