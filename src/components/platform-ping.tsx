"use client";

import { useEffect } from "react";

import { detectPlatform } from "@/lib/platform/detect";

const STORAGE_KEY = "moriwords-platform-ping";

// Signale au serveur, au plus une fois par jour et par type d'appareil, d'où
// le compte utilise MoriWords. Sans session, l'API répond 401 : on ignore.
export function PlatformPing() {
  useEffect(() => {
    const platform = detectPlatform();
    const marker = `${new Date().toISOString().slice(0, 10)}:${platform}`;

    try {
      if (localStorage.getItem(STORAGE_KEY) === marker) {
        return;
      }
    } catch {
      // Stockage indisponible (navigation privée) : on envoie quand même.
    }

    void fetch("/api/platform", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ platform }),
    })
      .then((response) => {
        if (response.ok) {
          try {
            localStorage.setItem(STORAGE_KEY, marker);
          } catch {
            // Rien à faire : on renverra demain, ou à la prochaine visite.
          }
        }
      })
      .catch(() => {});
  }, []);

  return null;
}
