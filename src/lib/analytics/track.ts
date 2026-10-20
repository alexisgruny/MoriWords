import { track } from "@vercel/analytics";

// Événements de parcours (Vercel Analytics, sans cookie ni donnée
// personnelle) : savoir ce que les visiteurs font vraiment sur le site, et où
// ils décrochent. Noms courts en français ; propriétés simples seulement
// (jamais d'e-mail, de nom ni de texte saisi).
export type TrackedEvent =
  | "inscription"
  | "google_clic"
  | "essai_analyse"
  | "lecon_terminee"
  | "jeu_termine"
  | "defi_termine"
  | "revision_terminee"
  | "palier_reussi"
  | "invitation_compte_clic";

export function trackEvent(name: TrackedEvent, properties?: Record<string, string | number | boolean>) {
  try {
    track(name, properties);
  } catch {
    // Mesure indisponible (bloqueur, hors Vercel) : sans effet sur le site.
  }
}
