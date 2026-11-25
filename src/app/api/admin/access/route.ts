import { setAccess } from "@/lib/access/access";
import { isAdminEmail } from "@/lib/admin/usage-stats";
import { requireUser } from "@/lib/auth/session";

// Passe un compte en testeur ou en démo depuis /admin (propriétaire seulement).
export async function POST(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }
  if (!isAdminEmail(user.email)) {
    return Response.json({ error: "Introuvable." }, { status: 404 });
  }

  const body: unknown = await request.json().catch(() => null);
  const userId =
    body && typeof body === "object" && "userId" in body && typeof body.userId === "string" ? body.userId : "";
  const access = body && typeof body === "object" && "access" in body ? body.access : null;

  if (!userId || userId.length > 100 || (access !== "demo" && access !== "tester")) {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  try {
    const updated = await setAccess(userId, access);
    return updated
      ? Response.json({ userId, access })
      : Response.json({ error: "Compte introuvable." }, { status: 404 });
  } catch (error) {
    console.error("Failed to change access:", error);
    return Response.json({ error: "Impossible de changer l'accès." }, { status: 500 });
  }
}
