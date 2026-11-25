import type { Prisma } from "@/generated/prisma/client";

import { mergeAchievements, mergeRecords, parseStoredProgress, progressSchema } from "@/lib/achievements/merge";
import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { limitUserWrites } from "@/lib/security/rate-limit";

// Copie par compte des succès et records des mini-jeux (voir GameProgress).
const MAX_BODY_LENGTH = 60_000;

async function stored(userId: string) {
  const row = await prisma.gameProgress.findUnique({ where: { userId } });
  return parseStoredProgress(row?.achievements ?? null, row?.records ?? null);
}

export async function GET(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }
  try {
    return Response.json(await stored(user.id));
  } catch (error) {
    console.error("Failed to load game progress:", error);
    return Response.json({ error: "Impossible de charger ta progression." }, { status: 500 });
  }
}

// Le navigateur envoie sa copie ; le serveur la fusionne avec la sienne (un
// appareil en retard n'efface donc rien) et renvoie le résultat.
export async function PUT(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  const writesLimited = await limitUserWrites(user.id);
  if (writesLimited) {
    return writesLimited;
  }

  const text = await request.text().catch(() => "");
  if (text.length > MAX_BODY_LENGTH) {
    return Response.json({ error: "Progression trop volumineuse." }, { status: 413 });
  }
  let body: unknown = null;
  try {
    body = JSON.parse(text);
  } catch {
    // Traité comme invalide juste en dessous.
  }
  const parsed = progressSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Progression invalide." }, { status: 400 });
  }

  try {
    const current = await stored(user.id);
    const merged = {
      achievements: mergeAchievements(current.achievements, parsed.data.achievements),
      records: mergeRecords(current.records, parsed.data.records),
    };
    const data = {
      achievements: merged.achievements as unknown as Prisma.InputJsonValue,
      records: merged.records as Prisma.InputJsonValue,
    };
    await prisma.gameProgress.upsert({
      where: { userId: user.id },
      create: { userId: user.id, ...data },
      update: data,
    });
    return Response.json(merged);
  } catch (error) {
    console.error("Failed to save game progress:", error);
    return Response.json({ error: "Impossible d'enregistrer ta progression." }, { status: 500 });
  }
}
