import { timingSafeEqual } from "node:crypto";

import { isAdminEmail } from "@/lib/admin/usage-stats";
import { prisma } from "@/lib/db/prisma";

// Trois niveaux d'accès aux fonctions qui appellent Claude (payantes) :
// - demo : tout nouveau compte. Contenu établi et caches uniquement, aucun
//   appel payant (le projet n'a pas encore de revenus).
// - tester : testeurs choisis (bouton dans /admin ou code d'invitation),
//   avec un quota quotidien ; leurs générations remplissent les caches
//   dont profitent ensuite les comptes démo.
// - owner : le compte OWNER_EMAIL, accès complet.
export type AccessLevel = "demo" | "tester" | "owner";

export const DEMO_CLAUDE_MESSAGE =
  "Cette fonction utilise l'IA : pendant la démo, elle est réservée aux testeurs. Tu peux demander l'accès depuis Mon compte.";

function readLimit(name: string, fallback: number): number {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

// Appels réels à Claude autorisés par jour (les réponses en cache ne comptent pas).
export function claudeDailyLimit(level: AccessLevel): number {
  if (level === "owner") return readLimit("CLAUDE_MAX_CALLS_PER_USER_PER_DAY", 150);
  if (level === "tester") return readLimit("CLAUDE_MAX_CALLS_PER_TESTER_PER_DAY", 20);
  return 0;
}

export function accessLevelOf(user: { email: string; access: string }): AccessLevel {
  if (isAdminEmail(user.email)) return "owner";
  return user.access === "tester" ? "tester" : "demo";
}

export async function getAccessLevel(userId: string): Promise<AccessLevel> {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true, access: true } });
  return user ? accessLevelOf(user) : "demo";
}

export async function setAccess(userId: string, access: "demo" | "tester"): Promise<boolean> {
  const { count } = await prisma.user.updateMany({ where: { id: userId }, data: { access } });
  return count === 1;
}

// Codes d'invitation testeur : TESTER_INVITE_CODES, séparés par des virgules
// (un par groupe : amis, Discord…, pour pouvoir en retirer un qui circule).
// Comparaison en temps constant, insensible à la casse et aux espaces.
export function isValidInviteCode(code: string, env: Record<string, string | undefined> = process.env): boolean {
  const candidate = Buffer.from(code.trim().toUpperCase());
  if (candidate.length === 0 || candidate.length > 64) return false;

  const codes = (env.TESTER_INVITE_CODES ?? "")
    .split(",")
    .map((entry) => entry.trim().toUpperCase())
    .filter((entry) => entry.length > 0);

  let valid = false;
  for (const entry of codes) {
    const expected = Buffer.from(entry);
    if (expected.length === candidate.length && timingSafeEqual(expected, candidate)) valid = true;
  }
  return valid;
}

const DAY_SECONDS = 24 * 60 * 60;

// Appels réels déjà faits aujourd'hui par le compte (même fenêtre que le
// compteur de consumeUserClaudeQuota).
export async function claudeCallsToday(userId: string, now: Date = new Date()): Promise<number> {
  const windowMs = DAY_SECONDS * 1000;
  const windowStart = new Date(Math.floor(now.getTime() / windowMs) * windowMs);
  const row = await prisma.rateLimitCounter.findUnique({
    where: { key_windowStart: { key: `claude:user:${userId}:day`, windowStart } },
    select: { count: true },
  });
  return row?.count ?? 0;
}

export type AccessStatus = { level: AccessLevel; used: number; limit: number };

export async function getAccessStatus(userId: string): Promise<AccessStatus> {
  const level = await getAccessLevel(userId);
  const limit = claudeDailyLimit(level);
  const used = level === "demo" ? 0 : Math.min(await claudeCallsToday(userId), limit);
  return { level, used, limit };
}

export type AccountRow = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  level: AccessLevel;
  // Appels réels à Claude aujourd'hui, et la limite du compte.
  callsToday: number;
  dailyLimit: number;
};

// Derniers comptes créés, pour activer l'accès testeur depuis /admin.
export async function listAccounts(limit = 100): Promise<AccountRow[]> {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
    select: { id: true, email: true, name: true, createdAt: true, access: true },
  });

  const windowMs = DAY_SECONDS * 1000;
  const windowStart = new Date(Math.floor(Date.now() / windowMs) * windowMs);
  const counters = await prisma.rateLimitCounter.findMany({
    where: { windowStart, key: { in: users.map((user) => `claude:user:${user.id}:day`) } },
    select: { key: true, count: true },
  });
  const callsByKey = new Map(counters.map((counter) => [counter.key, counter.count]));

  return users.map((user) => {
    const level = accessLevelOf(user);
    const dailyLimit = claudeDailyLimit(level);
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt.toISOString(),
      level,
      callsToday: Math.min(callsByKey.get(`claude:user:${user.id}:day`) ?? 0, dailyLimit),
      dailyLimit,
    };
  });
}
