"use client";

import { useSyncExternalStore } from "react";

import { trackEvent } from "@/lib/analytics/track";
import {
  type Achievement,
  type AchievementEvent,
  type AchievementState,
  EMPTY_STATE,
  applyEvent,
  parseState,
} from "@/lib/achievements/achievements";

// Stockage navigateur des succès. Tout accès peut échouer (navigation privée,
// stockage bloqué) : on continue alors sans rien garder.
const STORAGE_KEY = "moriwords-succes";
const CHANGE_EVENT = "moriwords-succes";
// Émis à chaque succès débloqué : AchievementToaster l'annonce et fête ça.
export const UNLOCK_EVENT = "moriwords-succes-debloque";
// Émis pour lancer des confettis depuis n'importe quel composant.
export const CELEBRATE_EVENT = "moriwords-celebration";

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

// Étapes du parcours mesurées (les réponses une à une, trop nombreuses, non).
function trackProgress(event: AchievementEvent) {
  if (event.type === "lesson-completed") trackEvent("lecon_terminee", { lecon: event.lessonId });
  else if (event.type === "game-finished") trackEvent("jeu_termine", { jeu: event.game });
  else if (event.type === "daily-challenge") trackEvent("defi_termine", { parfait: event.perfect });
  else if (event.type === "review-session") trackEvent("revision_terminee", { cartes: event.cards });
  else if (event.type === "exam-passed") trackEvent("palier_reussi", { niveau: event.level });
}

export function reportAchievement(event: AchievementEvent) {
  if (typeof window === "undefined") return;
  trackProgress(event);
  const { state, newlyUnlocked } = applyEvent(parseState(readRaw()), event);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Stockage indisponible : le succès s'affiche quand même pour cette fois.
  }
  for (const achievement of newlyUnlocked) {
    window.dispatchEvent(new CustomEvent<Achievement>(UNLOCK_EVENT, { detail: achievement }));
  }
}

// Copie complète, pour la synchronisation avec le compte (ProgressSync).
export function readAchievementState(): AchievementState {
  return parseState(readRaw());
}

export function writeAchievementState(state: AchievementState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Stockage indisponible : la copie du compte reste la référence.
  }
}

export const ACHIEVEMENTS_CHANGE_EVENT = CHANGE_EVENT;

export function celebrate() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(CELEBRATE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function useAchievementState(): AchievementState {
  // Rien côté serveur : l'état n'apparaît qu'une fois dans le navigateur.
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  return raw === null ? EMPTY_STATE : parseState(raw);
}
