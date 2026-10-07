import { auth } from "@/lib/auth/auth";
import { isCrossSiteWrite } from "@/lib/auth/session";
import { parseFeedback, saveFeedback } from "@/lib/feedback/feedback";
import { limitByIp } from "@/lib/security/rate-limit";

// Avis d'un testeur (bouton « Donner mon avis »). Ouvert sans compte pour
// que les visiteurs de la démo puissent écrire ; limité par IP contre le spam.
export async function POST(request: Request) {
  if (isCrossSiteWrite(request)) {
    return Response.json({ error: "Requête refusée." }, { status: 403 });
  }

  const body: unknown = await request.json().catch(() => null);
  const input = parseFeedback(body);
  if (!input) {
    return Response.json({ error: "Écris quelques mots (2 000 caractères au plus)." }, { status: 400 });
  }

  // Les erreurs relevées automatiquement ont leur propre plafond : une page
  // qui plante en boucle ne doit pas bloquer les vrais avis.
  const limited = await limitByIp(request, input.kind === "erreur" ? "erreur" : "feedback");
  if (limited) {
    return limited;
  }

  try {
    const session = await auth.api.getSession({ headers: request.headers }).catch(() => null);
    await saveFeedback(input, session?.user.id ?? null);
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to save feedback:", error);
    return Response.json({ error: "Impossible d'envoyer ton avis pour le moment." }, { status: 500 });
  }
}
