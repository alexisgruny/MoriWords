import { getAccessStatus, grantTesterFromCode, isValidInviteCode } from "@/lib/access/access";
import { requireUser } from "@/lib/auth/session";
import { limitByIp } from "@/lib/security/rate-limit";

// Code d'invitation testeur saisi dans Mon compte. Limité comme les connexions
// (essais par IP) pour qu'un code ne se devine pas à force d'essais.
export async function POST(request: Request) {
  const user = await requireUser(request);
  if (user instanceof Response) {
    return user;
  }

  const limited = await limitByIp(request, "auth");
  if (limited) {
    return limited;
  }

  const body: unknown = await request.json().catch(() => null);
  const code = body && typeof body === "object" && "code" in body && typeof body.code === "string" ? body.code : "";

  if (!isValidInviteCode(code)) {
    return Response.json({ error: "Ce code n'est pas valide." }, { status: 400 });
  }

  try {
    await grantTesterFromCode(user.id);
    return Response.json(await getAccessStatus(user.id));
  } catch (error) {
    console.error("Failed to redeem invite code:", error);
    return Response.json({ error: "Impossible d'activer l'accès testeur." }, { status: 500 });
  }
}
