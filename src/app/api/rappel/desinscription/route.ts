import { prisma } from "@/lib/db/prisma";
import { isValidReminderToken } from "@/lib/reminders/email-reminder";

// Désinscription des rappels en un clic, depuis le lien de l'e-mail (sans
// connexion : le lien est signé). Répond par une petite page lisible.
function page(message: string, status = 200) {
  return new Response(
    `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Rappels MoriWords</title></head><body style="font-family:system-ui,sans-serif;max-width:32rem;margin:3rem auto;padding:0 1rem;line-height:1.5"><p>${message}</p><p><a href="/compte">Mon compte</a> · <a href="/">MoriWords</a></p></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}

async function unsubscribe(request: Request) {
  const url = new URL(request.url);
  const userId = url.searchParams.get("u") ?? "";
  const token = url.searchParams.get("t") ?? "";
  if (!userId || !token || userId.length > 100 || !isValidReminderToken(userId, token)) {
    return page("Ce lien n'est pas valide. Tu peux aussi désactiver le rappel depuis ton compte.", 400);
  }
  try {
    await prisma.user.updateMany({ where: { id: userId }, data: { dailyReminder: false } });
    return page(
      "C'est noté : tu ne recevras plus de rappel par e-mail. Tu peux le réactiver à tout moment depuis ton compte.",
    );
  } catch (error) {
    console.error("Reminder unsubscribe failed:", error);
    return page("Impossible d'enregistrer ton choix pour le moment. Réessaie plus tard ou passe par ton compte.", 500);
  }
}

export const GET = unsubscribe;
// Désinscription « en un clic » des messageries (en-tête List-Unsubscribe).
export const POST = unsubscribe;
