import { z } from "zod";

import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { JLPT_KANJI } from "@/lib/kanji/kanji";

const KNOWN_KANJI = new Set(JLPT_KANJI.map((entry) => entry.kanji));

const bodySchema = z.object({
  kanji: z.string().refine((value) => KNOWN_KANJI.has(value)),
  // null : retire le choix, la couleur revient aux résultats des exercices.
  mark: z.enum(["known", "unknown"]).nullable(),
});

// « Je connais » (vert) ou « À revoir » (rouge) : le choix de l'élève sur un
// kanji, qui passe avant la couleur calculée d'après ses exercices.
export async function PUT(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));

  if (!parsed.success) {
    return Response.json({ error: "Ce kanji est inconnu." }, { status: 400 });
  }

  const { kanji, mark } = parsed.data;

  try {
    if (mark === null) {
      await prisma.kanjiMark.deleteMany({ where: { userId: user.id, kanji } });
    } else {
      const known = mark === "known";
      await prisma.kanjiMark.upsert({
        where: { userId_kanji: { userId: user.id, kanji } },
        update: { known },
        create: { userId: user.id, kanji, known },
      });
    }

    return Response.json({ kanji, mark });
  } catch (error) {
    console.error("Failed to save kanji mark:", error);
    return Response.json({ error: "Impossible d'enregistrer ton choix." }, { status: 500 });
  }
}
