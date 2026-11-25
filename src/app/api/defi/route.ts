import type { Prisma } from "@/generated/prisma/client";
import { buildChallenge } from "@/lib/daily-challenge/challenge";
import { prisma } from "@/lib/db/prisma";
import { hasKanji } from "@/lib/japanese/script";
import { getJapaneseTokenizer } from "@/lib/tokenizer/japanese-tokenizer";

// Lecture en kana d'une phrase (découpage local, sans Claude), pour qu'un
// débutant puisse lire les choix écrits en kanji à la correction.
// On repart du texte d'origine (le découpage ne renvoie pas la ponctuation) et
// on remplace chaque mot en kanji par sa lecture. 何 devant と, で, だ ou の se
// lit なん : le dictionnaire de kuromoji donne なに partout.
async function readingOf(text: string): Promise<string> {
  const tokens = await getJapaneseTokenizer().tokenize(text);
  let result = "";
  let cursor = 0;
  tokens.forEach((token, index) => {
    const at = text.indexOf(token.surface, cursor);
    if (at < 0 || !token.surface) return;
    result += text.slice(cursor, at);
    const next = tokens[index + 1]?.surface ?? "";
    const reading = token.surface === "何" && /^[とでだの]/.test(next) ? "なん" : token.reading;
    result += hasKanji(token.surface) && reading ? reading : token.surface;
    cursor = at + token.surface.length;
  });
  return result + text.slice(cursor);
}

// Questions du défi du jour, sans compte. Le jour vient du navigateur (minuit
// chez l'utilisateur), mais seulement aujourd'hui à un jour près côté serveur
// (fuseaux horaires) : impossible de lire les défis des jours suivants.
// Le défi est calculé à la première demande du jour puis figé en base : un
// déploiement qui ajoute des questions ne le change plus en cours de journée.
export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("jour") ?? "";
  const day = /^\d{5}$/.test(raw) ? Number(raw) : Number.NaN;
  const serverDay = Math.floor(Date.now() / 86_400_000);

  if (!Number.isInteger(day) || Math.abs(day - serverDay) > 1) {
    return Response.json({ error: "Défi introuvable." }, { status: 400 });
  }

  try {
    const stored = await prisma.dailyChallenge.findUnique({ where: { day } });
    let items = stored?.items;
    if (!Array.isArray(items)) {
      const built = await Promise.all(
        buildChallenge(day).map(async (item) => {
          const withKanji = item.choices.filter((choice) => hasKanji(choice));
          const readings = Object.fromEntries(
            await Promise.all(withKanji.map(async (choice) => [choice, await readingOf(choice)] as const)),
          );
          return { ...item, readings };
        }),
      );
      // Deux premières demandes simultanées : la première écrite gagne, et
      // les deux renvoient celle-là.
      await prisma.dailyChallenge.createMany({
        data: [{ day, items: built as unknown as Prisma.InputJsonValue }],
        skipDuplicates: true,
      });
      items = (await prisma.dailyChallenge.findUniqueOrThrow({ where: { day } })).items;
    }
    return Response.json({ day, items }, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
  } catch (error) {
    console.error("Failed to build daily challenge:", error);
    return Response.json({ error: "Impossible de préparer le défi." }, { status: 500 });
  }
}
