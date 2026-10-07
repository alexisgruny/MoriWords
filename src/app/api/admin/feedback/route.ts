import { isAdminEmail } from "@/lib/admin/usage-stats";
import { requireUser } from "@/lib/auth/session";
import { setFeedbackHandled } from "@/lib/feedback/feedback";

// Marque un avis comme traité ou à traiter depuis /admin (propriétaire seulement).
export async function POST(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }
  if (!isAdminEmail(user.email)) {
    return Response.json({ error: "Introuvable." }, { status: 404 });
  }

  const body: unknown = await request.json().catch(() => null);
  const id = body && typeof body === "object" && "id" in body && typeof body.id === "string" ? body.id : "";
  const handled = body && typeof body === "object" && "handled" in body ? body.handled : null;

  if (!id || id.length > 100 || typeof handled !== "boolean") {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  try {
    return (await setFeedbackHandled(id, handled))
      ? Response.json({ id, handled })
      : Response.json({ error: "Avis introuvable." }, { status: 404 });
  } catch (error) {
    console.error("Failed to update feedback:", error);
    return Response.json({ error: "Impossible de mettre à jour l'avis." }, { status: 500 });
  }
}
