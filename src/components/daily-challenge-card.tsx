"use client";

import Link from "next/link";

import { useAchievementState } from "@/lib/achievements/achievement-store";
import { challengeStreak } from "@/lib/daily-challenge/challenge-share";
import { dayNumber } from "@/lib/daily/day-number";

// Rappel du défi du jour sur la page des decks : une raison de plus de
// revenir chaque jour. Fait ou pas, et la série de jours (gardée avec les succès).
export function DailyChallengeCard() {
  const { stats } = useAchievementState();
  const today = dayNumber(new Date());
  const done = stats.challengeDays.includes(today);
  const streak = challengeStreak(stats.challengeDays, today);

  return (
    <Link
      href="/defi"
      className={`panel flex items-center gap-3 transition hover:border-[var(--accent)] ${done ? "" : "border-[var(--accent)]!"}`}
    >
      <span className="text-3xl" aria-hidden="true">
        📅
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold text-[var(--ink)]">{done ? "Défi du jour relevé ✓" : "Défi du jour"}</span>
        <span className="block text-sm text-[var(--muted)]">
          {done
            ? "Reviens demain pour le suivant."
            : "10 questions, les mêmes pour tout le monde. Deux minutes, un score à partager."}
          {streak > 1 ? ` 🔥 ${streak} jours d'affilée.` : ""}
        </span>
      </span>
      <span className="text-[var(--accent)]" aria-hidden="true">
        →
      </span>
    </Link>
  );
}
