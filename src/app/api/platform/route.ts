import { requireUser } from "@/lib/auth/session";
import { isPlatform } from "@/lib/platform/detect";
import { recordPlatformVisit } from "@/lib/platform/visits";

// Le navigateur signale une fois par jour le type d'appareil utilisé
// (ordinateur, navigateur mobile, appli installée), pour la page admin.
export async function POST(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  try {
    const body: unknown = await request.json().catch(() => null);
    const platform = typeof body === "object" && body !== null && "platform" in body ? body.platform : null;

    if (!isPlatform(platform)) {
      return Response.json({ error: "Type d'appareil inconnu." }, { status: 400 });
    }

    await recordPlatformVisit(user.id, platform);
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error("Failed to record platform visit:", error);
    return Response.json({ error: "Impossible d'enregistrer la visite." }, { status: 500 });
  }
}
