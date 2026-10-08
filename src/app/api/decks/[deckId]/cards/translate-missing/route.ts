import { requireUser } from "@/lib/auth/session";
import { setClaudeContext } from "@/lib/security/claude-usage";
import { limitByIp } from "@/lib/security/rate-limit";
import { boundedStringList } from "@/lib/security/input-limits";
import { findOwnedDeck } from "@/lib/decks/ownership";
import { rejectIfOfficialDeck } from "@/lib/decks/official-guard";
import { translateMissingBatch } from "@/lib/decks/translate-missing";

// Donne un sens (traduction automatique) aux cartes du deck qui n'en ont pas.
// Ne touche jamais une carte qui a déjà un sens. Le client renvoie dans
// excludeIds les cartes déjà tentées sans succès, pour ne pas boucler dessus.
export async function POST(
  request: Request,
  { params }: { params: Promise<{ deckId: string }> },
) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  setClaudeContext({ userId: user.id, action: "translate-missing" });

  const limited = await limitByIp(request, "claude");
  if (limited) {
    return limited;
  }

  try {
    const { deckId } = await params;
    const body: unknown = await request.json().catch(() => ({}));
    const rawExcluded =
      typeof body === "object" && body !== null && "excludeIds" in body ? body.excludeIds : [];
    const excludeIds = boundedStringList(rawExcluded, 1000);

    const deck = await findOwnedDeck(deckId, user.id);

    if (!deck) {
      return Response.json({ error: "Deck introuvable." }, { status: 404 });
    }

    const locked = await rejectIfOfficialDeck(deckId);
    if (locked) {
      return locked;
    }

    return Response.json(await translateMissingBatch({ deckId }, excludeIds));
  } catch (error) {
    console.error("Failed to translate cards without meaning:", error);
    return Response.json(
      { error: "Impossible de traduire les mots sans sens." },
      { status: 500 },
    );
  }
}
