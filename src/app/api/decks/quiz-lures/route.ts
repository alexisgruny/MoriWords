import { requireUser } from "@/lib/auth/session";
import { quizLures } from "@/lib/decks/quiz-lures";
import { MAX_LEMMA_LENGTH, MAX_MEANING_LENGTH } from "@/lib/security/input-limits";

// Pièges du QCM de révision pour un mot : sens de mots ou de kanji qui lui
// ressemblent, tirés des données du site (jamais de Claude).
export async function GET(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  const { searchParams } = new URL(request.url);
  const lemma = searchParams.get("lemma")?.trim() ?? "";
  const meaning = searchParams.get("meaning")?.trim() ?? "";

  if (!lemma || !meaning || lemma.length > MAX_LEMMA_LENGTH || meaning.length > MAX_MEANING_LENGTH) {
    return Response.json({ error: "Le mot et son sens sont requis." }, { status: 400 });
  }

  try {
    return Response.json({ lures: quizLures(lemma, meaning) });
  } catch (error) {
    console.error("Failed to build quiz lures:", error);
    return Response.json({ error: "Impossible de préparer le quiz." }, { status: 500 });
  }
}
