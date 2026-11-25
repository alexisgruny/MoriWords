import { isCrossSiteWrite } from "@/lib/auth/session";
import { classifyDifficulty } from "@/lib/difficulty/classify";
import { MAX_TRIAL_TEXT_LENGTH } from "@/lib/security/input-limits";
import { limitByIp } from "@/lib/security/rate-limit";
import { getJapaneseTokenizer } from "@/lib/tokenizer/japanese-tokenizer";
import { translatePartOfSpeech } from "@/lib/tokenizer/part-of-speech-labels";
import { isNoiseToken } from "@/lib/tokenizer/token-filters";
import { findFreeMeanings } from "@/lib/translation/translate";

// Essai de l'analyse sans compte (page d'accueil) : découpage local et sens
// déjà connus (cache partagé, dictionnaire local). Jamais d'appel à Claude ni
// d'écriture en base, hors compteur anti-abus par IP.
export async function POST(request: Request) {
  if (isCrossSiteWrite(request)) {
    return Response.json({ error: "Requête refusée." }, { status: 403 });
  }

  const limited = await limitByIp(request, "essai");
  if (limited) {
    return limited;
  }

  const body: unknown = await request.json().catch(() => null);
  const text =
    body && typeof body === "object" && "text" in body && typeof body.text === "string" ? body.text.trim() : "";

  if (!text) {
    return Response.json({ error: "Colle une phrase en japonais." }, { status: 400 });
  }
  if (text.length > MAX_TRIAL_TEXT_LENGTH) {
    return Response.json({ error: `Pour l'essai, ${MAX_TRIAL_TEXT_LENGTH} caractères au plus.` }, { status: 400 });
  }

  try {
    const tokens = (await getJapaneseTokenizer().tokenize(text)).filter((token) => !isNoiseToken(token));
    const meanings = await findFreeMeanings(tokens.map((token) => token.baseForm || token.surface));

    return Response.json({
      tokens: tokens.map((token) => {
        const lemma = token.baseForm || token.surface;
        return {
          surface: token.surface,
          reading: token.reading ?? null,
          lemma,
          kind: translatePartOfSpeech(token.partOfSpeech),
          level: classifyDifficulty(lemma, token.reading ?? null, token.partOfSpeech),
          // Particules et auxiliaires (は, を, ます, た…) : affichés sans être des mots à toucher.
          grammatical: /助詞|助動詞/.test(token.partOfSpeech),
          meaning: meanings.get(lemma) ?? null,
        };
      }),
    });
  } catch (error) {
    console.error("Trial analysis failed:", error);
    return Response.json({ error: "Impossible d'analyser ce texte pour le moment." }, { status: 500 });
  }
}
