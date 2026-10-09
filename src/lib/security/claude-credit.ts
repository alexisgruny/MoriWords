import Anthropic from "@anthropic-ai/sdk";

import { isEmailConfigured, sendEmail } from "@/lib/email/send-email";

import { hitRateLimit } from "./rate-limit";

// Crédit Anthropic prépayé sans recharge automatique : une fois épuisé,
// l'API refuse tous les appels. Les visiteurs voient un message clair et le
// propriétaire (OWNER_EMAIL) reçoit un e-mail pour recharger.

export const CLAUDE_CREDIT_EXHAUSTED_MESSAGE =
  "L'IA fait une pause pour le moment. Le reste du site marche normalement, réessaie un peu plus tard.";

// Une alerte au plus toutes les 6 heures, même si des centaines d'appels échouent.
const ALERT_WINDOW_SECONDS = 6 * 60 * 60;

// L'API répond « billing_error » ou un 400 « Your credit balance is too low ».
export function isCreditExhaustedError(error: unknown): boolean {
  if (!(error instanceof Anthropic.APIError)) {
    return false;
  }

  return error.type === "billing_error" || error.status === 402 || /credit balance/i.test(error.message);
}

// Prévient le propriétaire, sans jamais faire échouer la requête du visiteur.
export async function alertOwnerCreditExhausted(now: Date = new Date()): Promise<void> {
  const ownerEmail = process.env.OWNER_EMAIL?.trim();
  if (!ownerEmail || !isEmailConfigured) {
    return;
  }

  try {
    const { allowed } = await hitRateLimit("alert:claude-credit", 1, ALERT_WINDOW_SECONDS, now);
    if (!allowed) {
      return;
    }

    await sendEmail({
      to: ownerEmail,
      subject: "MoriWords : crédit Anthropic épuisé",
      text: "Le crédit Anthropic est épuisé : les fonctions IA de MoriWords sont en pause.\n\nRecharge-le sur https://console.anthropic.com/settings/billing\n\nProchaine alerte dans 6 heures au plus tôt si le problème continue.",
      html: `<p>Le crédit Anthropic est épuisé : les fonctions IA de MoriWords sont en pause.</p>
<p><a href="https://console.anthropic.com/settings/billing">Recharger le crédit</a></p>
<p>Prochaine alerte dans 6 heures au plus tôt si le problème continue.</p>`,
    });
  } catch (alertError) {
    console.error("Alerte de crédit Anthropic non envoyée:", alertError);
  }
}
