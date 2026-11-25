import { createHmac, timingSafeEqual } from "node:crypto";

import { prisma } from "@/lib/db/prisma";
import { escapeHtml, sendEmail } from "@/lib/email/send-email";
import { SITE_URL } from "@/lib/site";
import { newCardsPerDay } from "@/lib/srs/new-cards-server";

// Rappel quotidien par e-mail : seulement pour les comptes qui l'ont demandé
// (case sur /compte), à l'adresse confirmée, quand des cartes attendent et
// qu'aucune révision n'a encore été faite dans la journée. Un lien signé
// permet de s'en désinscrire en un clic, sans se connecter.

// Signature du lien de désinscription (le secret des sessions, déjà présent).
export function reminderToken(userId: string, secret = process.env.BETTER_AUTH_SECRET ?? ""): string {
  return createHmac("sha256", secret).update(`rappel:${userId}`).digest("base64url");
}

export function isValidReminderToken(
  userId: string,
  token: string,
  secret = process.env.BETTER_AUTH_SECRET ?? "",
): boolean {
  if (!secret) return false;
  const expected = Buffer.from(reminderToken(userId, secret));
  const received = Buffer.from(token);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

export function unsubscribeUrl(userId: string): string {
  return `${SITE_URL}/api/rappel/desinscription?u=${encodeURIComponent(userId)}&t=${encodeURIComponent(reminderToken(userId))}`;
}

function startOfDay(now: Date): Date {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  return start;
}

export type ReminderTarget = { userId: string; email: string; name: string; dueCards: number };

// Comptes à prévenir maintenant, avec leur nombre de cartes à revoir (mots
// déjà vus dus, plus les nouveaux dans la limite du jour).
export async function findReminderTargets(now: Date = new Date(), limit = 200): Promise<ReminderTarget[]> {
  const start = startOfDay(now);
  const users = await prisma.user.findMany({
    where: { dailyReminder: true, emailVerified: true },
    select: { id: true, email: true, name: true },
    take: limit,
  });

  const targets: ReminderTarget[] = [];
  for (const user of users) {
    const ownCards = { deck: { userId: user.id } };
    const [reviewedToday, seenDue, newDue, perDay, introducedToday] = await Promise.all([
      prisma.reviewLog.count({ where: { card: ownCards, reviewedAt: { gte: start } } }),
      prisma.card.count({ where: { ...ownCards, dueAt: { lte: now }, reviewLogs: { some: {} } } }),
      prisma.card.count({ where: { ...ownCards, dueAt: { lte: now }, reviewLogs: { none: {} } } }),
      newCardsPerDay(user.id),
      prisma.card.count({
        where: {
          ...ownCards,
          reviewLogs: { some: { reviewedAt: { gte: start } }, none: { reviewedAt: { lt: start } } },
        },
      }),
    ]);
    if (reviewedToday > 0) continue;
    const dueCards = seenDue + Math.min(newDue, Math.max(0, perDay - introducedToday));
    if (dueCards > 0) targets.push({ userId: user.id, email: user.email, name: user.name, dueCards });
  }
  return targets;
}

export async function sendReminderEmail(target: ReminderTarget) {
  const greeting = target.name ? `Bonjour ${target.name.split(/\s+/)[0]},` : "Bonjour,";
  const cards = `${target.dueCards} carte${target.dueCards > 1 ? "s" : ""}`;
  // Environ 10 secondes par carte, arrondi à la minute (au moins une).
  const minutes = Math.max(1, Math.round((target.dueCards * 10) / 60));
  const reviewUrl = `${SITE_URL}/decks/reviser`;
  const stopUrl = unsubscribeUrl(target.userId);
  await sendEmail({
    to: target.email,
    subject: `${cards} t'attendent sur MoriWords`,
    text: `${greeting}\n\n${cards} t'attendent aujourd'hui, environ ${minutes} minute${minutes > 1 ? "s" : ""} de révision.\n\nRéviser maintenant : ${reviewUrl}\n\nTu ne veux plus de ce rappel ? ${stopUrl}\n\nMoriWords`,
    html: `<p>${escapeHtml(greeting)}</p>
<p><strong>${escapeHtml(cards)}</strong> t'attendent aujourd'hui, environ ${minutes} minute${minutes > 1 ? "s" : ""} de révision.</p>
<p><a href="${escapeHtml(reviewUrl)}">Réviser maintenant</a></p>
<p style="color:#777;font-size:12px">Tu ne veux plus de ce rappel ? <a href="${escapeHtml(stopUrl)}">Ne plus recevoir de rappel</a></p>
<p>MoriWords</p>`,
    headers: { "List-Unsubscribe": `<${stopUrl}>` },
  });
}
