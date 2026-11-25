"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import type { TodaySummary } from "@/lib/srs/today";

// Bandeau sous l'analyse de texte, sur l'accueil connecté : l'action du jour
// (réviser), la série en cours, ou par où commencer quand il n'y a pas encore
// de cartes. Rien pendant le chargement (pas de saut de mise en page visible :
// il arrive sous le formulaire).
export function DueTodayStrip() {
  const [today, setToday] = useState<TodaySummary | null>(null);

  useEffect(() => {
    let isCancelled = false;
    void fetch("/api/today")
      .then((response) => (response.ok ? (response.json() as Promise<TodaySummary>) : null))
      .then((data) => {
        if (!isCancelled && data && typeof data.dueCount === "number") setToday(data);
      })
      .catch(() => undefined);
    return () => {
      isCancelled = true;
    };
  }, []);

  if (!today) return null;

  const streak = today.streak.currentStreak;
  const base = "fade-in-up flex items-center gap-3 rounded-2xl border px-4 py-3 transition";

  if (today.dueCount > 0) {
    // Environ 10 secondes par carte, arrondi à la minute (au moins une).
    const minutes = Math.max(1, Math.round((today.dueCount * 10) / 60));
    return (
      <Link href="/decks/reviser" className={`${base} border-[var(--accent)] bg-[var(--accent-soft)] hover:shadow-sm`}>
        <span className="text-2xl" aria-hidden="true">
          🗂️
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-[var(--ink)]">
            {today.dueCount} carte{today.dueCount > 1 ? "s" : ""} t&apos;attend{today.dueCount > 1 ? "ent" : ""}{" "}
            aujourd&apos;hui
          </span>
          <span className="block text-sm text-[var(--muted)]">
            Environ {minutes} min{streak > 0 ? ` · 🔥 série de ${streak} jour${streak > 1 ? "s" : ""}` : ""}
          </span>
        </span>
        <span className="shrink-0 font-semibold text-[var(--accent-dark)]">Réviser →</span>
      </Link>
    );
  }

  if (today.totalCards === 0) {
    return (
      <Link
        href="/decks/officiels"
        className={`${base} border-[var(--line)] bg-[var(--paper)] hover:border-[var(--accent)]`}
      >
        <span className="text-2xl" aria-hidden="true">
          🌱
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-[var(--ink)]">Pas encore de cartes à réviser</span>
          <span className="block text-sm text-[var(--muted)]">
            Analyse une phrase, ou suis un deck officiel du N5 au N1.
          </span>
        </span>
        <span className="shrink-0 font-semibold text-[var(--accent-dark)]">Decks →</span>
      </Link>
    );
  }

  return (
    <p className={`${base} border-[var(--line)] bg-[var(--paper)] text-sm text-[var(--ink)]`}>
      <span className="text-2xl" aria-hidden="true">
        {streak > 0 ? "🔥" : "✅"}
      </span>
      <span>
        <span className="block font-semibold">Rien à réviser pour l&apos;instant</span>
        <span className="block text-[var(--muted)]">
          {streak > 0
            ? `Série de ${streak} jour${streak > 1 ? "s" : ""}. Reviens demain pour la continuer.`
            : "Tes prochaines cartes reviendront au bon moment."}
        </span>
      </span>
    </p>
  );
}
