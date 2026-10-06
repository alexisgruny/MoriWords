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
});

export type FeedbackInput = { message: string; page: string | null; contact: string | null };

export function parseFeedback(body: unknown): FeedbackInput | null {
  const parsed = feedbackSchema.safeParse(body);
  if (!parsed.success) {
    return null;
  }

  const contact = parsed.data.contact && z.email().safeParse(parsed.data.contact).success ? parsed.data.contact : null;
  return { message: parsed.data.message, page: parsed.data.page ?? null, contact };
}

export async function saveFeedback(input: FeedbackInput, userId: string | null) {
  return prisma.feedback.create({
    data: { message: input.message, page: input.page, contact: input.contact, userId },
    select: { id: true },
  });
}

export type FeedbackEntry = { id: string; message: string; page: string | null; contact: string | null; email: string | null; createdAt: string };

// Derniers avis pour la page /admin.
export async function listRecentFeedback(limit = 50): Promise<FeedbackEntry[]> {
  const rows = await prisma.feedback.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
    select: { id: true, message: true, page: true, contact: true, createdAt: true, user: { select: { email: true } } },
  });

  return rows.map((row) => ({
    id: row.id,
    message: row.message,
    page: row.page,
    contact: row.contact,
    email: row.user?.email ?? null,
    createdAt: row.createdAt.toISOString(),
  }));
}
