import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { limitUserWrites } from "@/lib/security/rate-limit";
import { isNewCardsChoice } from "@/lib/srs/new-cards";
import { newCardsPerDay } from "@/lib/srs/new-cards-server";

// Réglages de révision du compte connecté (nouveaux mots par jour).
export async function GET(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  try {
    return Response.json({ newCardsPerDay: await newCardsPerDay(user.id) });
  } catch (error) {
    console.error("Failed to load preferences:", error);
    return Response.json({ error: "Impossible de charger tes préférences." }, { status: 500 });
  }
}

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
    const value = typeof body === "object" && body !== null ? (body as Record<string, unknown>).newCardsPerDay : null;

    if (!isNewCardsChoice(value)) {
      return Response.json({ error: "Préférence invalide." }, { status: 400 });
    }

    await prisma.user.update({ where: { id: user.id }, data: { newCardsPerDay: value } });
    return Response.json({ newCardsPerDay: value });
  } catch (error) {
    console.error("Failed to save preferences:", error);
    return Response.json({ error: "Impossible d'enregistrer ta préférence." }, { status: 500 });
  }
}
