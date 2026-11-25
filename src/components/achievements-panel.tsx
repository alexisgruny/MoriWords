"use client";

import Link from "next/link";

import { ACHIEVEMENTS } from "@/lib/achievements/achievements";
import { useAchievementState } from "@/lib/achievements/achievement-store";

// Grille des succès : débloqués en couleur avec leur date, les autres en
// grisé avec leur avancement (« 37 / 100 »), pour donner le prochain but.
export function AchievementsPanel({ compact = false }: { compact?: boolean }) {
  const { stats, unlocked } = useAchievementState();
  const unlockedCount = ACHIEVEMENTS.filter((achievement) => unlocked[achievement.id]).length;
  // Version courte (page Jeux) : les plus proches d'être débloqués d'abord.
  const shown = compact
    ? [...ACHIEVEMENTS]
        .filter((achievement) => !unlocked[achievement.id])
        .sort((a, b) => b.progress(stats) / b.goal - a.progress(stats) / a.goal)
        .slice(0, 3)
    : ACHIEVEMENTS;

  return (
    <section className="panel" aria-labelledby="achievements-title">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="achievements-title" className="text-lg font-bold text-[var(--ink)]">
          {compact ? "Prochains succès" : "Tous les succès"}
        </h2>
        <p className="text-sm text-[var(--muted)]">
          <strong className="text-[var(--ink)]">{unlockedCount}</strong> / {ACHIEVEMENTS.length} débloqués
        </p>
      </div>
      {!compact ? (
        <p className="mt-1 text-sm text-[var(--muted)]">
          Meilleur combo&nbsp;: <strong className="text-[var(--ink)]">{stats.bestCombo}</strong> · Bonnes
          réponses&nbsp;: <strong className="text-[var(--ink)]">{stats.correct}</strong> · Leçons validées&nbsp;:{" "}
          <strong className="text-[var(--ink)]">{stats.lessons.length}</strong>
        </p>
      ) : null}
      <ul className={`mt-3 grid gap-2 ${compact ? "" : "sm:grid-cols-2"}`}>
        {shown.map((achievement) => {
          const date = unlocked[achievement.id];
          const progress = achievement.progress(stats);
          return (
            <li
              key={achievement.id}
              className={`flex items-center gap-3 rounded-xl border p-3 ${
                date ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--line)] bg-[var(--paper)]"
              }`}
            >
              <span className={`text-3xl ${date ? "" : "opacity-35 grayscale"}`} aria-hidden="true">
                {achievement.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-[var(--ink)]">
                  {achievement.title}
                  <span className="sr-only">{date ? " (débloqué)" : " (pas encore débloqué)"}</span>
                </span>
                <span className="block text-sm text-[var(--muted)]">{achievement.description}</span>
                {date ? (
                  <span className="mt-0.5 block text-xs font-semibold text-[var(--accent-dark)]">
                    ✓ Débloqué le {new Date(date).toLocaleDateString("fr-FR")}
                  </span>
                ) : achievement.goal > 1 ? (
                  <span className="mt-1 flex items-center gap-2 text-xs text-[var(--muted)]">
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--tint)]" aria-hidden="true">
                      <span
                        className="block h-full rounded-full bg-[var(--accent)]"
                        style={{ width: `${(progress / achievement.goal) * 100}%` }}
                      />
                    </span>
                    <span className="mono">
                      {progress} / {achievement.goal}
                    </span>
                  </span>
                ) : null}
              </span>
            </li>
          );
        })}
      </ul>
      {compact ? (
        <Link href="/jeux/succes" className="link-button mt-3 inline-block text-sm!">
          Voir tous mes succès →
        </Link>
      ) : null}
    </section>
  );
}
