import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { limitUserWrites } from "@/lib/security/rate-limit";
import { NEW_CARDS_PER_DAY, isNewCardsChoice } from "@/lib/srs/new-cards";

// Réglages de révision du compte connecté : nouveaux mots par jour et rappel
// quotidien par e-mail.
export async function GET(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  try {
    const account = await prisma.user.findUnique({
      where: { id: user.id },
      select: { newCardsPerDay: true, dailyReminder: true },
    });
    return Response.json({
      newCardsPerDay: account?.newCardsPerDay ?? NEW_CARDS_PER_DAY,
      dailyReminder: account?.dailyReminder ?? false,
    });
  } catch (error) {
    console.error("Failed to load preferences:", error);
    return Response.json({ error: "Impossible de charger tes préférences." }, { status: 500 });
  }
}

// Un seul réglage ou les deux à la fois ; tout le reste est refusé.
export async function PATCH(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  const writesLimited = await limitUserWrites(user.id);
  if (writesLimited) {
    return writesLimited;
  }

  try {
    const body: unknown = await request.json().catch(() => null);
    const candidate = typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {};
    const data: { newCardsPerDay?: number; dailyReminder?: boolean } = {};

    if ("newCardsPerDay" in candidate) {
      if (!isNewCardsChoice(candidate.newCardsPerDay))
        return Response.json({ error: "Préférence invalide." }, { status: 400 });
      data.newCardsPerDay = candidate.newCardsPerDay;
    }
    if ("dailyReminder" in candidate) {
      if (typeof candidate.dailyReminder !== "boolean")
        return Response.json({ error: "Préférence invalide." }, { status: 400 });
      data.dailyReminder = candidate.dailyReminder;
    }
    if (Object.keys(data).length === 0) {
      return Response.json({ error: "Préférence invalide." }, { status: 400 });
    }

    const saved = await prisma.user.update({
      where: { id: user.id },
      data,
      select: { newCardsPerDay: true, dailyReminder: true },
    });
    return Response.json(saved);
  } catch (error) {
    console.error("Failed to save preferences:", error);
    return Response.json({ error: "Impossible d'enregistrer ta préférence." }, { status: 500 });
  }
}
