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
export type Leaderboard = { top: LeaderboardRow[]; me: { rank: number; score: number } | null };

// Classement : le meilleur score de chaque compte, du plus haut au plus bas.
export async function getLeaderboard(game: LeaderboardGame, userId: string | null): Promise<Leaderboard> {
  const best = await prisma.gameScore.groupBy({
    by: ["userId"],
    where: { game },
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
