import { requireUser } from "@/lib/auth/session";
import { getLeaderboard, isLeaderboardGame, isPlausibleScore, recordScore } from "@/lib/games/leaderboard";
import { limitUserWrites } from "@/lib/security/rate-limit";

// Classement d'un mini-jeu (?jeu=tri) : lisible par tous ; le rang du compte
// connecté en plus.
export async function GET(request: Request) {
  const game = new URL(request.url).searchParams.get("jeu");
  if (!isLeaderboardGame(game)) {
    return Response.json({ error: "Jeu inconnu." }, { status: 400 });
  }
  const user = await requireUser(request);
  try {
    return Response.json(await getLeaderboard(game, user instanceof Response ? null : user.id));
  } catch (error) {
    console.error("Failed to load leaderboard:", error);
    return Response.json({ error: "Impossible de charger le classement." }, { status: 500 });
  }
}

// Score d'une partie finie (compte connecté).
export async function POST(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }
  const writesLimited = await limitUserWrites(user.id);
  if (writesLimited) {
    return writesLimited;
  }
  try {
    const body: unknown = await request.json().catch(() => null);
    const game = typeof body === "object" && body !== null ? (body as Record<string, unknown>).jeu : null;
    const score = typeof body === "object" && body !== null ? (body as Record<string, unknown>).score : null;
    if (!isLeaderboardGame(game) || !isPlausibleScore(score)) {
      return Response.json({ error: "Score invalide." }, { status: 400 });
    }
    await recordScore(user.id, game, score);
    return Response.json(await getLeaderboard(game, user.id), { status: 201 });
  } catch (error) {
    console.error("Failed to record score:", error);
    return Response.json({ error: "Impossible d'enregistrer le score." }, { status: 500 });
  }
}
