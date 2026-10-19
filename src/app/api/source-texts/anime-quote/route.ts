import { requireUser } from "@/lib/auth/session";
import { limitUserWrites } from "@/lib/security/rate-limit";
import { prisma } from "@/lib/db/prisma";
import { pickAnimeQuote } from "@/lib/feeds/anime-quote";

// Propose une réplique d'anime vérifiée (pas encore vue par le compte) et
// l'enregistre comme nouveau texte source, prêt à être analysé comme
// n'importe quel autre texte. Aucun appel à Claude.
export async function POST(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  const limited = await limitUserWrites(user.id);
  if (limited) {
    return limited;
  }

  try {
    const seen = await prisma.sourceText.findMany({
      where: { origin: "anime-quote", userId: user.id },
      select: { content: true },
    });
    const quote = pickAnimeQuote(seen.map((entry) => entry.content));

    const sourceText = await prisma.sourceText.create({
      data: {
        userId: user.id,
        content: quote.ja,
        title: `${quote.anime} — ${quote.speaker}`,
        origin: "anime-quote",
        category: "anime",
        sourceLanguage: "ja",
        targetLanguage: "fr",
      },
    });

    return Response.json({ sourceText }, { status: 201 });
  } catch (error) {
    console.error("Failed to pick anime quote:", error);
    return Response.json({ error: "Impossible de proposer une réplique pour le moment." }, { status: 500 });
  }
}
