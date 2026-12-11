"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { DailyReminder } from "@/components/daily-reminder";
import { FollowOfficialDeck } from "@/components/follow-official-deck";
import type { TodaySummary } from "@/lib/srs/today";
import type { WeekProgress } from "@/lib/srs/weekly-progress";

// ~10 secondes par carte en moyenne : de quoi dire « 3 minutes » plutôt
// qu'un nombre de cartes abstrait.
const SECONDS_PER_CARD = 10;

const plural = (count: number, word: string) => `${count} ${word}${count > 1 ? "s" : ""}`;

function isTodaySummary(value: unknown): value is TodaySummary {
  return typeof value === "object" && value !== null && "dueCount" in value && "streak" in value;
}

// Bloc « Aujourd'hui » en haut de la page Decks : ce qu'il reste à réviser,
// la série de jours et la progression, avec un seul gros bouton. (Retiré de
// la page d'analyse pour la garder dégagée sur téléphone.)
export function TodayPanel() {
  const [summary, setSummary] = useState<TodaySummary | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch("/api/today");
        const data: unknown = await response.json();

        if (cancelled) return;
        if (response.ok && isTodaySummary(data)) setSummary(data);
        else setFailed(true);
      } catch {
        // Le bloc reste masqué : l'analyse reste utilisable sans lui.
        if (!cancelled) setFailed(true);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  // Pendant le chargement, un bloc de la hauteur du panneau : vide, le premier
  // écran de Decks était regroupé avec le suivant, puis tout sautait à l'arrivée.
  if (failed) {
    return null;
  }
  if (!summary) {
    return (
      <div className="skeleton mb-3 h-[32rem] rounded-2xl sm:mb-8 sm:h-64">
        <span className="sr-only">Chargement de ta journée…</span>
      </div>
    );
  }

  // Nouveau compte : rien à réviser encore, on propose trois façons de démarrer
  // (sinon le premier écran de la page Decks restait vide sur téléphone).
  if (summary.totalCards === 0) {
    return <StartPanel />;
  }

  const { streak, dueCount } = summary;
  const minutes = Math.max(1, Math.ceil((dueCount * SECONDS_PER_CARD) / 60));
  const streakText =
    streak.currentStreak > 0
      ? `🔥 ${plural(streak.currentStreak, "jour")} d'affilée${streak.reviewedToday ? "" : "\u00A0: révise aujourd'hui pour la garder"}`
      : streak.longestStreak > 0
        ? `Série interrompue (record\u00A0: ${plural(streak.longestStreak, "jour")}). Reprends-la aujourd'hui\u202F!`
        : "Première révision aujourd'hui\u202F? C'est le début de ta série.";

  return (
    <section className="panel fade-in-up mb-3 sm:mb-8" aria-labelledby="today-title">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="today-title" className="text-lg font-bold text-[var(--ink)]">
            {dueCount > 0 ? `${plural(dueCount, "carte")} à revoir aujourd'hui` : "Tout est révisé pour aujourd'hui ✓"}
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {dueCount > 0 ? `Environ ${plural(minutes, "minute")}. ` : "Ajoute de nouveaux mots ci-dessous. "}
            {streakText}
          </p>
        </div>
        {dueCount > 0 ? (
          <Link href="/decks/reviser" className="primary-button shrink-0 text-center">
            Réviser maintenant
          </Link>
        ) : null}
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-[var(--line)] pt-4 text-center">
        <div>
          <dt className="text-xs text-[var(--muted)]">Mots dans tes decks</dt>
          <dd className="text-xl font-bold text-[var(--ink)]">{summary.totalCards}</dd>
        </div>
        <div>
          <dt className="text-xs text-[var(--muted)]">Bien ancrés</dt>
          <dd className="text-xl font-bold text-[var(--ink)]">{summary.matureCards}</dd>
        </div>
        <div>
          <dt className="text-xs text-[var(--muted)]">Révisions du jour</dt>
          <dd className="text-xl font-bold text-[var(--ink)]">{summary.reviewsToday}</dd>
        </div>
      </dl>

      <WeeklyProgressChart weeks={summary.weeklyProgress ?? []} />

      <DailyReminder />
    </section>
  );
}

// Courbe des mots bien ancrés sur 8 semaines, en barres : de quoi voir que
// les révisions paient, au-delà d'un chiffre du jour.
function WeeklyProgressChart({ weeks }: { weeks: WeekProgress[] }) {
  if (!weeks.some((week) => week.reviews > 0 || week.mastered > 0)) {
    return null;
  }

  const max = Math.max(1, ...weeks.map((week) => week.mastered));
  const first = weeks[0].mastered;
  const last = weeks[weeks.length - 1].mastered;
  const formatDate = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });

  return (
    <figure className="mt-4 border-t border-[var(--line)] pt-4">
      <figcaption className="mb-2 flex items-baseline justify-between gap-3 text-xs text-[var(--muted)]">
        <span>Mots bien ancrés, 8 dernières semaines</span>
        <span className="font-semibold text-[var(--ink)]">
          {last - first >= 0 ? "+" : ""}
          {last - first}
        </span>
      </figcaption>
      <ol className="flex h-16 items-end gap-1.5" aria-label={`De ${first} à ${last} mots bien ancrés en 8 semaines`}>
        {weeks.map((week) => (
          <li
            key={week.weekEnd}
            className="flex-1 rounded-t-sm bg-[var(--accent)]"
            style={{ height: `${Math.max(4, (week.mastered / max) * 100)}%`, opacity: week.mastered > 0 ? 1 : 0.25 }}
            title={`Semaine jusqu'au ${formatDate(week.weekEnd)} : ${week.mastered} mot(s) bien ancré(s), ${week.reviews} révision(s)`}
          >
            <span className="sr-only">
              Semaine finissant le {formatDate(week.weekEnd)} : {week.mastered} mot(s) bien ancré(s), {week.reviews}{" "}
              révision(s)
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

// Premiers pas d'un nouveau compte : un deck tout prêt, l'analyse d'une
// réplique, ou le parcours pour qui ne lit pas encore les kana.
function StartPanel() {
  return (
    <section className="panel fade-in-up mb-3 sm:mb-8" aria-labelledby="start-title">
      <h2 id="start-title" className="text-lg font-bold text-[var(--ink)]">
        Bienvenue&#8239;! Par où commencer&#8239;?
      </h2>
      <p className="mt-1 text-sm text-[var(--muted)] max-md:hidden">Ta première révision se lance en un clic.</p>
      <ul className="mt-3 flex flex-col gap-2 sm:mt-4 sm:gap-3">
        <li className="flex flex-col gap-2 rounded-xl border border-[var(--line)] p-2.5 sm:flex-row sm:p-3 sm:items-center sm:justify-between">
          <span>
            <span className="block font-semibold text-[var(--ink)]">📚 Les mots essentiels du N5</span>
            <span className="block text-sm text-[var(--muted)]">
              Un deck tout prêt, à réviser quelques minutes par jour.
            </span>
          </span>
          <FollowOfficialDeck
            officialId="jlpt-n5"
            label="Commencer ce deck →"
            className="primary-button shrink-0 text-center"
          />
        </li>
        <li className="flex flex-col gap-2 rounded-xl border border-[var(--line)] p-2.5 sm:flex-row sm:p-3 sm:items-center sm:justify-between">
          <span>
            <span className="block font-semibold text-[var(--ink)]">🔍 Une réplique d&apos;anime</span>
            <span className="block text-sm text-[var(--muted)]">
              Colle-la, chaque mot est expliqué et devient une fiche.
            </span>
          </span>
          <Link href="/" className="secondary-button shrink-0 text-center">
            Analyser une réplique
          </Link>
        </li>
        <li className="flex flex-col gap-2 rounded-xl border border-[var(--line)] p-2.5 sm:flex-row sm:p-3 sm:items-center sm:justify-between">
          <span>
            <span className="block font-semibold text-[var(--ink)]">🌱 Tu ne lis pas encore les kana&#8239;?</span>
            <span className="block text-sm text-[var(--muted)]">Le parcours débutant part de zéro, en 10 leçons.</span>
          </span>
          <Link href="/parcours" className="secondary-button shrink-0 text-center">
            Parcours débutant
          </Link>
        </li>
      </ul>
    </section>
  );
}
