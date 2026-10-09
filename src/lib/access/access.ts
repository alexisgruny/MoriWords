import { timingSafeEqual } from "node:crypto";

import { isAdminEmail } from "@/lib/admin/usage-stats";
import { prisma } from "@/lib/db/prisma";
import { isEmailConfigured } from "@/lib/email/send-email";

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

export const EMAIL_NOT_VERIFIED_MESSAGE =
  "Ton accès testeur s'active dès que ton adresse e-mail est confirmée. Clique sur le lien reçu par e-mail, ou renvoie-le depuis Mon compte.";

// Valeur du champ access pour un code testeur saisi avant la confirmation de
// l'adresse : l'IA reste fermée (un code peut circuler, une fausse adresse ne
// doit pas suffire). La confirmation la change en "tester" (voir auth.ts). Un
// testeur choisi dans /admin passe directement en "tester", sans attente.
export const TESTER_PENDING = "tester-pending";

type AccessUser = { email: string; access: string };

export function awaitsEmailVerification(user: AccessUser): boolean {
  return user.access === TESTER_PENDING && !isAdminEmail(user.email);
}

export function accessLevelOf(user: AccessUser): AccessLevel {
  if (isAdminEmail(user.email)) return "owner";
  return user.access === "tester" ? "tester" : "demo";
}

const ACCESS_USER_SELECT = { email: true, access: true } as const;

export async function getAccessLevel(userId: string): Promise<AccessLevel> {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: ACCESS_USER_SELECT });
  return user ? accessLevelOf(user) : "demo";
}

// Message à afficher quand un appel à l'IA est refusé à un compte sans quota.
export async function claudeRefusalMessage(userId: string): Promise<string> {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: ACCESS_USER_SELECT });
  return user && awaitsEmailVerification(user) ? EMAIL_NOT_VERIFIED_MESSAGE : DEMO_CLAUDE_MESSAGE;
}

export async function setAccess(userId: string, access: "demo" | "tester"): Promise<boolean> {
  const { count } = await prisma.user.updateMany({ where: { id: userId }, data: { access } });
  return count === 1;
}

// Code testeur valide : accès immédiat si l'adresse est confirmée (ou si
// aucun e-mail ne peut être envoyé pour la confirmer), sinon en attente.
export async function grantTesterFromCode(userId: string, requireVerifiedEmail = isEmailConfigured): Promise<void> {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { access: true, emailVerified: true } });
  if (!user || user.access === "tester") return;
  const access = requireVerifiedEmail && !user.emailVerified ? TESTER_PENDING : "tester";
  await prisma.user.update({ where: { id: userId }, data: { access } });
}

// Appelé une fois l'adresse confirmée : un code en attente devient actif.
export async function activatePendingTester(userId: string): Promise<void> {
  await prisma.user.updateMany({ where: { id: userId, access: TESTER_PENDING }, data: { access: "tester" } });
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
async function claudeCallsToday(userId: string, now: Date = new Date()): Promise<number> {
  const windowMs = DAY_SECONDS * 1000;
  const windowStart = new Date(Math.floor(now.getTime() / windowMs) * windowMs);
  const row = await prisma.rateLimitCounter.findUnique({
    where: { key_windowStart: { key: `claude:user:${userId}:day`, windowStart } },
    select: { count: true },
  });
  return row?.count ?? 0;
}

// awaitingEmailVerification : code testeur accepté, adresse pas encore confirmée.
type AccessStatus = { level: AccessLevel; used: number; limit: number; awaitingEmailVerification: boolean };

export async function getAccessStatus(userId: string): Promise<AccessStatus> {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: ACCESS_USER_SELECT });
  const level = user ? accessLevelOf(user) : "demo";
  const limit = claudeDailyLimit(level);
  const used = level === "demo" ? 0 : Math.min(await claudeCallsToday(userId), limit);
  return { level, used, limit, awaitingEmailVerification: user ? awaitsEmailVerification(user) : false };
}

export type AccountRow = {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  level: AccessLevel;
  emailVerified: boolean;
  // Appels réels à Claude aujourd'hui, et la limite du compte.
  callsToday: number;
  dailyLimit: number;
};

// Derniers comptes créés, pour activer l'accès testeur depuis /admin.
export async function listAccounts(limit = 100): Promise<AccountRow[]> {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
    select: { id: true, email: true, name: true, createdAt: true, access: true, emailVerified: true },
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
      emailVerified: user.emailVerified,
      callsToday: Math.min(callsByKey.get(`claude:user:${user.id}:day`) ?? 0, dailyLimit),
      dailyLimit,
    };
  });
}
