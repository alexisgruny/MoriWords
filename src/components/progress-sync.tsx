"use client";

import { useEffect } from "react";

import type { AchievementState } from "@/lib/achievements/achievements";
import {
  ACHIEVEMENTS_CHANGE_EVENT,
  readAchievementState,
  writeAchievementState,
} from "@/lib/achievements/achievement-store";
import { authClient } from "@/lib/auth/auth-client";
import { RECORDS_CHANGE_EVENT, readAllRecords, writeAllRecords } from "@/lib/games/records";

// Regroupe les changements (un combo fait plusieurs réponses par minute).
const PUSH_DELAY_MS = 5000;

type Progress = { achievements: AchievementState; records: Record<string, number> };

const snapshot = (): Progress => ({ achievements: readAchievementState(), records: readAllRecords() });

// Avec un compte : envoie la copie du navigateur, le serveur la fusionne avec
// celle du compte et renvoie le résultat, gardé ici. Une fois à la connexion,
// puis après chaque changement. Sans compte, rien ne part.
export function ProgressSync() {
  const { data: session } = authClient.useSession();
  const userId = session?.user.id;

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    // Dernière version connue des deux côtés : nos propres écritures ne relancent pas d'envoi.
    let lastSynced = "";

    async function push() {
      const local = snapshot();
      try {
        const response = await fetch("/api/progression", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(local),
        });
        if (!response.ok || cancelled) return;
        const merged = (await response.json()) as Progress;
        lastSynced = JSON.stringify(merged);
        if (JSON.stringify(merged.achievements) !== JSON.stringify(local.achievements))
          writeAchievementState(merged.achievements);
        if (JSON.stringify(merged.records) !== JSON.stringify(local.records)) writeAllRecords(merged.records);
      } catch {
        // Hors ligne ou serveur indisponible : on réessaiera au prochain changement.
      }
    }

    function schedule() {
      if (JSON.stringify(snapshot()) === lastSynced) return;
      clearTimeout(timer);
      timer = setTimeout(() => void push(), PUSH_DELAY_MS);
    }

    void push();
    window.addEventListener(ACHIEVEMENTS_CHANGE_EVENT, schedule);
    window.addEventListener(RECORDS_CHANGE_EVENT, schedule);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      window.removeEventListener(ACHIEVEMENTS_CHANGE_EVENT, schedule);
      window.removeEventListener(RECORDS_CHANGE_EVENT, schedule);
    };
  }, [userId]);

  return null;
}
