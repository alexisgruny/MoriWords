import { buildChallenge } from "@/lib/daily-challenge/challenge";

// Questions du défi du jour, sans compte. Le jour vient du navigateur (minuit
// chez l'utilisateur), mais seulement aujourd'hui à un jour près côté serveur
// (fuseaux horaires) : impossible de lire les défis des jours suivants.
// Calcul pur et identique pour tous : la réponse se met en cache.
export function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("jour") ?? "";
  const day = /^\d{5}$/.test(raw) ? Number(raw) : Number.NaN;
  const serverDay = Math.floor(Date.now() / 86_400_000);

  if (!Number.isInteger(day) || Math.abs(day - serverDay) > 1) {
    return Response.json({ error: "Défi introuvable." }, { status: 400 });
  }

  return Response.json(
    { day, items: buildChallenge(day) },
    { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } },
  );
}
