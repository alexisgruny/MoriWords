import { timingSafeEqual } from "node:crypto";

import { findReminderTargets, sendReminderEmail } from "@/lib/reminders/email-reminder";

// Rappel quotidien par e-mail (voir vercel.json, vers 18 h, heure de Paris).
// Protégé par CRON_SECRET, comme le cron news-rss : Vercel envoie
// « Authorization: Bearer $CRON_SECRET » quand la variable est configurée.
export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    console.error("CRON_SECRET n'est pas configuré : les rappels par e-mail sont désactivés.");
    return Response.json({ error: "Cron non configuré." }, { status: 500 });
  }

  const received = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${cronSecret}`);
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) {
    return Response.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const targets = await findReminderTargets();
    let sent = 0;
    for (const target of targets) {
      // Un envoi raté n'empêche pas les suivants.
      await sendReminderEmail(target).then(
        () => (sent += 1),
        (error) => console.error("Reminder email failed:", error),
      );
    }
    return Response.json({ candidates: targets.length, sent });
  } catch (error) {
    console.error("Daily reminders failed:", error);
    return Response.json({ error: "Les rappels ont échoué." }, { status: 500 });
  }
}
