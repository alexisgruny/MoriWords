import { getAccessStatus } from "@/lib/access/access";
import { requireUser } from "@/lib/auth/session";

// Niveau d'accès du compte (démo, testeur, propriétaire) et générations IA
// utilisées aujourd'hui, pour la page Mon compte.
export async function GET(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  try {
    return Response.json(await getAccessStatus(user.id));
  } catch (error) {
    console.error("Failed to load access status:", error);
    return Response.json({ error: "Impossible de charger ton accès." }, { status: 500 });
  }
}
