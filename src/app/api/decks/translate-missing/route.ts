import { requireUser } from "@/lib/auth/session";
import { setClaudeContext } from "@/lib/security/claude-usage";
import { limitByIp } from "@/lib/security/rate-limit";
import { boundedStringList } from "@/lib/security/input-limits";
import { translateMissingBatch } from "@/lib/decks/translate-missing";

// Comme la route d'un deck, mais sur tous les decks du compte d'un coup. Les
// decks officiels restent exclus : ils ne se modifient pas.
export async function POST(request: Request) {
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
    const body: unknown = await request.json().catch(() => ({}));
    const rawExcluded =
      typeof body === "object" && body !== null && "excludeIds" in body ? body.excludeIds : [];
    const excludeIds = boundedStringList(rawExcluded, 1000);

    return Response.json(
      await translateMissingBatch({ deck: { userId: user.id, officialId: null } }, excludeIds),
    );
  } catch (error) {
    console.error("Failed to translate cards without meaning in all decks:", error);
    return Response.json(
      { error: "Impossible de traduire les mots sans sens." },
      { status: 500 },
    );
  }
}
