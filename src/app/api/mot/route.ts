import { isCrossSiteWrite } from "@/lib/auth/session";
import { classifyDifficulty } from "@/lib/difficulty/classify";
import { MAX_TAP_TEXT, tokenAt } from "@/lib/dictionary/tap";
import { limitByIp } from "@/lib/security/rate-limit";
import { katakanaToHiragana } from "@/lib/japanese/script";
import { getJapaneseTokenizer } from "@/lib/tokenizer/japanese-tokenizer";
import { translatePartOfSpeech } from "@/lib/tokenizer/part-of-speech-labels";
import { findFreeMeanings } from "@/lib/translation/translate";

// Dictionnaire au toucher : le mot à la position touchée dans une phrase,
// avec sa lecture et son sens déjà connu (cache partagé, dictionnaire local).
// Ouvert sans compte, jamais d'appel à Claude ni d'écriture en base, hors
// compteur anti-abus par IP.
export async function POST(request: Request) {
  if (isCrossSiteWrite(request)) {
    return Response.json({ error: "Requête refusée." }, { status: 403 });
  }

  const limited = await limitByIp(request, "dictionnaire");
  if (limited) {
    return limited;
  }

  const body: unknown = await request.json().catch(() => null);
  const candidate = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const text = typeof candidate.text === "string" ? candidate.text : "";
  const offset = candidate.offset;

  if (
    !text.trim() ||
    text.length > MAX_TAP_TEXT ||
    typeof offset !== "number" ||
    !Number.isInteger(offset) ||
    offset < 0 ||
    offset >= text.length
  ) {
    return Response.json({ error: "Mot introuvable." }, { status: 400 });
  }

  try {
    const token = tokenAt(text, await getJapaneseTokenizer().tokenize(text), offset);
    if (!token) {
      return Response.json({ word: null });
    }
    const lemma = token.baseForm || token.surface;
    const meaning = (await findFreeMeanings([lemma])).get(lemma) ?? null;

    return Response.json({
      word: {
        surface: token.surface,
        reading: token.reading ? katakanaToHiragana(token.reading) : null,
        lemma,
        kind: translatePartOfSpeech(token.partOfSpeech),
        level: classifyDifficulty(lemma, token.reading ?? null, token.partOfSpeech),
        meaning,
      },
    });
  } catch (error) {
    console.error("Tap dictionary lookup failed:", error);
    return Response.json({ error: "Impossible de chercher ce mot pour le moment." }, { status: 500 });
  }
}
