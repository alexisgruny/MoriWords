import { z } from "zod";

import { prisma } from "@/lib/db/prisma";

export const FEEDBACK_MAX_LENGTH = 2000;

// Corps attendu par POST /api/feedback. Le contact n'est gardé que s'il
// ressemble à un email ; la page est un chemin du site (pas d'URL externe).
const feedbackSchema = z.object({
  message: z.string().trim().min(3).max(FEEDBACK_MAX_LENGTH),
  page: z
    .string()
    .max(300)
    .regex(/^\/[^\s]*$/)
    .optional(),
  contact: z.string().trim().max(200).optional(),
  // "testeur" : demande d'accès testeur envoyée depuis Mon compte ;
  // "erreur" : erreur survenue dans le navigateur d'un visiteur (automatique).
  kind: z.enum(["avis", "testeur", "erreur"]).optional(),
});

export type FeedbackKind = "avis" | "testeur" | "erreur";
type FeedbackInput = { message: string; page: string | null; contact: string | null; kind?: FeedbackKind };

export function parseFeedback(body: unknown): FeedbackInput | null {
  const parsed = feedbackSchema.safeParse(body);
  if (!parsed.success) {
    return null;
  }

  const contact = parsed.data.contact && z.email().safeParse(parsed.data.contact).success ? parsed.data.contact : null;
  return { message: parsed.data.message, page: parsed.data.page ?? null, contact, kind: parsed.data.kind ?? "avis" };
}

export async function saveFeedback(input: FeedbackInput, userId: string | null) {
  return prisma.feedback.create({
    data: { message: input.message, page: input.page, contact: input.contact, kind: input.kind ?? "avis", userId },
    select: { id: true },
  });
}

export type FeedbackEntry = {
  id: string;
  kind: FeedbackKind;
  message: string;
  page: string | null;
  contact: string | null;
  email: string | null;
  // Compte à l'origine de l'avis (pour activer l'accès testeur d'un clic).
  userId: string | null;
  createdAt: string;
  handled: boolean;
};

// Derniers avis pour la page /admin : ceux à traiter d'abord.
export async function listRecentFeedback(limit = 100): Promise<FeedbackEntry[]> {
  const rows = await prisma.feedback.findMany({
    orderBy: [{ handledAt: { sort: "desc", nulls: "first" } }, { createdAt: "desc" }],
    take: limit,
    select: {
      id: true,
      kind: true,
      message: true,
      page: true,
      contact: true,
      createdAt: true,
      handledAt: true,
      userId: true,
      user: { select: { email: true } },
    },
  });

  return rows.map((row) => ({
    id: row.id,
    kind: row.kind === "testeur" || row.kind === "erreur" ? row.kind : "avis",
    message: row.message,
    page: row.page,
    contact: row.contact,
    email: row.user?.email ?? null,
    userId: row.userId,
    createdAt: row.createdAt.toISOString(),
    handled: row.handledAt !== null,
  }));
}

// Marque un avis comme traité (ou le remet à traiter). false : avis introuvable.
export async function setFeedbackHandled(id: string, handled: boolean): Promise<boolean> {
  const { count } = await prisma.feedback.updateMany({
    where: { id },
    data: { handledAt: handled ? new Date() : null },
  });
  return count === 1;
}
