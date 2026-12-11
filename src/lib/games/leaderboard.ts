import { prisma } from "@/lib/db/prisma";

// Jeux à classement, et score plausible maximal (au-delà : refusé).
export const LEADERBOARD_GAMES = ["tri"] as const;
export type LeaderboardGame = (typeof LEADERBOARD_GAMES)[number];
const MAX_SCORE = 1_000_000;
const TOP = 10;

export function isLeaderboardGame(value: unknown): value is LeaderboardGame {
  return typeof value === "string" && (LEADERBOARD_GAMES as readonly string[]).includes(value);
}

export function isPlausibleScore(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= MAX_SCORE;
}

// Nom affiché : le prénom seul (premier mot du nom du compte), court.
export function displayName(name: string | null | undefined): string {
  const first = (name ?? "").trim().split(/\s+/)[0] ?? "";
  return first ? first.slice(0, 16) : "Joueur";
}

export type LeaderboardRow = { rank: number; name: string; score: number; isMe: boolean };
export type Ranking = { top: LeaderboardRow[]; me: { rank: number; score: number } | null };
// Tous les temps, et la semaine en cours (une place à prendre pour les
// nouveaux venus, même quand le haut du classement général est figé).
export type Leaderboard = Ranking & { week: Ranking };

// Lundi 0 h (UTC) de la semaine en cours : le classement de la semaine repart
// de zéro chaque lundi.
export function startOfWeek(now: Date): Date {
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  start.setUTCDate(start.getUTCDate() - ((start.getUTCDay() + 6) % 7));
  return start;
}

export async function getLeaderboard(
  game: LeaderboardGame,
  userId: string | null,
  now: Date = new Date(),
): Promise<Leaderboard> {
  const [allTime, week] = await Promise.all([ranking(game, userId), ranking(game, userId, startOfWeek(now))]);
  return { ...allTime, week };
}

// Le meilleur score de chaque compte (depuis since), du plus haut au plus bas.
async function ranking(game: LeaderboardGame, userId: string | null, since?: Date): Promise<Ranking> {
  const best = await prisma.gameScore.groupBy({
    by: ["userId"],
    where: { game, ...(since ? { createdAt: { gte: since } } : {}) },
    _max: { score: true },
    orderBy: { _max: { score: "desc" } },
  });
  const users = await prisma.user.findMany({
    where: { id: { in: best.slice(0, TOP).map((row) => row.userId) } },
    select: { id: true, name: true },
  });
  const names = new Map(users.map((user) => [user.id, displayName(user.name)]));
  const top = best.slice(0, TOP).map((row, index) => ({
    rank: index + 1,
    name: names.get(row.userId) ?? "Joueur",
    score: row._max.score ?? 0,
    isMe: row.userId === userId,
  }));
  const myIndex = userId ? best.findIndex((row) => row.userId === userId) : -1;
  return { top, me: myIndex >= 0 ? { rank: myIndex + 1, score: best[myIndex]._max.score ?? 0 } : null };
}

export async function recordScore(userId: string, game: LeaderboardGame, score: number): Promise<void> {
  await prisma.gameScore.create({ data: { userId, game, score } });
}
