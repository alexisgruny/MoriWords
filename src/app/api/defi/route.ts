import { buildChallenge } from "@/lib/daily-challenge/challenge";
import { getJapaneseTokenizer } from "@/lib/tokenizer/japanese-tokenizer";

const HAS_KANJI = /\p{Script=Han}/u;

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
    result += HAS_KANJI.test(token.surface) && reading ? reading : token.surface;
    cursor = at + token.surface.length;
  });
  return result + text.slice(cursor);
}

// Questions du défi du jour, sans compte. Le jour vient du navigateur (minuit
// chez l'utilisateur), mais seulement aujourd'hui à un jour près côté serveur
// (fuseaux horaires) : impossible de lire les défis des jours suivants.
// Calcul pur et identique pour tous : la réponse se met en cache.
export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("jour") ?? "";
  const day = /^\d{5}$/.test(raw) ? Number(raw) : Number.NaN;
  const serverDay = Math.floor(Date.now() / 86_400_000);

  if (!Number.isInteger(day) || Math.abs(day - serverDay) > 1) {
    return Response.json({ error: "Défi introuvable." }, { status: 400 });
  }

  try {
    const items = await Promise.all(
      buildChallenge(day).map(async (item) => {
        const withKanji = item.choices.filter((choice) => HAS_KANJI.test(choice));
        const readings = Object.fromEntries(await Promise.all(withKanji.map(async (choice) => [choice, await readingOf(choice)] as const)));
        return { ...item, readings };
      }),
    );
    return Response.json({ day, items }, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } });
  } catch (error) {
    console.error("Failed to build daily challenge:", error);
    return Response.json({ error: "Impossible de préparer le défi." }, { status: 500 });
  }
}
