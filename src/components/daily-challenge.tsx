"use client";

import Link from "next/link";
import { SignupInvite } from "@/components/signup-invite";
import { useEffect, useRef, useState } from "react";

import { AnswerDiff } from "@/components/answer-diff";
import { ComboBadge, useCombo } from "@/components/combo";
import { InstallAppHint } from "@/components/install-app";
import { SpeakButton } from "@/components/speak-button";
import { useChoiceKeys } from "@/components/use-choice-keys";
import { celebrate, reportAchievement, useAchievementState } from "@/lib/achievements/achievement-store";
import {
  type ChallengeItem,
  FIRST_CHALLENGE_DAY,
  challengeStreak,
  shareText,
} from "@/lib/daily-challenge/challenge-share";
import { dayNumber } from "@/lib/daily/day-number";

// Partie du jour gardée dans le navigateur : on la reprend après un
// rechargement, et on ne rejoue pas un défi déjà fini (comme Wordle). Les
// questions sont gardées avec les réponses : si le contenu des cours change
// dans la journée (mise en ligne), la partie commencée reste la même.
const STORAGE_KEY = "moriwords-defi";
type Saved = { day: number; picks: string[]; items?: ChallengeItem[] };

function readSaved(day: number): { picks: string[]; items: ChallengeItem[] | null } {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null") as Saved | null;
    if (!saved || saved.day !== day || !Array.isArray(saved.picks)) return { picks: [], items: null };
    return { picks: saved.picks, items: Array.isArray(saved.items) && saved.items.length > 0 ? saved.items : null };
  } catch {
    return { picks: [], items: null };
  }
}

function writeSaved(day: number, picks: string[], items: ChallengeItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ day, picks, items }));
  } catch {
    // Stockage indisponible : la partie ne survivra pas à un rechargement.
  }
}

function untilMidnight(now: Date): string {
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const minutes = Math.ceil((midnight.getTime() - now.getTime()) / 60_000);
  return minutes >= 60 ? `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")}` : `${minutes} min`;
}

export function DailyChallenge() {
  const [day, setDay] = useState<number | null>(null);
  const [items, setItems] = useState<ChallengeItem[] | null>(null);
  const [picks, setPicks] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const { combo, register } = useCombo();
  const { stats } = useAchievementState();
  const panelRef = useRef<HTMLElement>(null);
  const currentChoices = items && picks.length < items.length ? items[picks.length].choices : [];
  useChoiceKeys({ ref: panelRef, choices: currentChoices, answered: false, onChoose: (choice) => choose(choice) });

  // Le jour se lit dans le navigateur (minuit chez l'utilisateur).
  useEffect(() => {
    const today = dayNumber(new Date());
    let cancelled = false;
    fetch(`/api/defi?jour=${today}`)
      .then((response) => (response.ok ? (response.json() as Promise<{ items: ChallengeItem[] }>) : Promise.reject()))
      .then((data) => {
        if (cancelled) return;
        setDay(today);
        const saved = readSaved(today);
        // Partie déjà commencée aujourd'hui : on garde ses questions.
        setItems(saved.items && saved.picks.length > 0 ? saved.items : data.items);
        setPicks(saved.picks);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  if (failed) {
    return <p className="error-banner">Le défi du jour n&apos;a pas pu être chargé. Réessaie dans un instant.</p>;
  }
  if (!items || day === null) {
    return (
      <div className="skeleton h-72 rounded-2xl">
        <span className="sr-only">Préparation du défi…</span>
      </div>
    );
  }

  const results = picks.map((pick, index) => pick === items[index].answer);
  const isDone = picks.length >= items.length;
  function choose(choice: string) {
    if (day === null || !items || isDone) return;
    const next = [...picks, choice];
    const correct = choice === items[picks.length].answer;
    register(correct);
    setPicks(next);
    writeSaved(day, next, items);
    if (next.length === items.length) {
      const score = next.filter((pick, index) => pick === items[index].answer).length;
      const perfect = score === items.length;
      reportAchievement({ type: "daily-challenge", day, perfect });
      if (score >= 8) celebrate();
    }
  }

  async function share() {
    if (day === null) return;
    const text = shareText(day, results);
    try {
      if (navigator.share) {
        await navigator.share({ text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Partage annulé ou presse-papier refusé : rien à faire.
    }
  }

  if (isDone) {
    const score = results.filter(Boolean).length;
    const streak = challengeStreak(stats.challengeDays, day);
    return (
      <section className="panel fade-in-up text-center" aria-labelledby="defi-result">
        <p className="eyebrow">Défi n°{day - FIRST_CHALLENGE_DAY + 1}</p>
        <h2 id="defi-result" className="mono mt-1 text-5xl font-bold text-[var(--ink)]">
          {score} / {items.length}
        </h2>
        <p className="mt-2 text-lg text-[var(--ink)]">
          {score === items.length
            ? "Journée parfaite 🌸"
            : score >= 8
              ? "Excellent\u202F!"
              : score >= 5
                ? "Bien joué\u202F!"
                : "Demain sera meilleur\u202F!"}
        </p>
        <p className="mt-3 text-2xl tracking-widest" aria-label={`${score} bonnes réponses sur ${items.length}`}>
          {results.map((correct) => (correct ? "🟩" : "🟥")).join("")}
        </p>
        {streak > 0 ? (
          <p className="mt-2 text-sm font-semibold text-[var(--accent-dark)]">
            🔥 {streak} jour{streak > 1 ? "s" : ""} de défi d&apos;affilée
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => void share()} className="primary-button">
            {copied ? "Copié ✓" : "Partager mon score"}
          </button>
          <Link href="/jeux/succes" className="secondary-button">
            Mes succès
          </Link>
        </div>
        <p className="mt-4 text-sm text-[var(--muted)]">Prochain défi dans {untilMidnight(new Date())}.</p>
        <div className="mt-3">
          <InstallAppHint reason="Ajoute MoriWords à ton écran d'accueil pour retrouver le défi de demain en un geste." />
        </div>

        {/* Suite pour un visiteur venu d'un lien partagé : garder sa série, ou apprendre. */}
        <div className="mt-4 flex flex-col gap-2 rounded-xl border border-[var(--line)] p-3 text-left">
          <SignupInvite
            place="defi"
            reason="Crée un compte pour garder ta série de défis et tes succès sur tous tes appareils."
          />
          <p className="text-sm text-[var(--ink)]">
            Envie d&apos;aller plus loin&#8239;?{" "}
            <Link href="/parcours" className="link-button text-sm!">
              Le parcours débutant
            </Link>{" "}
            t&apos;apprend à lire le japonais en 10 leçons.
          </p>
        </div>

        {/* Ouvert d'emblée : la correction sert de mini-cours (différence, lecture, leçon à revoir). */}
        <details className="mt-4 text-left" open>
          <summary className="cursor-pointer text-sm font-semibold text-[var(--muted)] hover:text-[var(--ink)]">
            Comprendre mes réponses
          </summary>
          <ol className="mt-3 flex flex-col gap-2">
            {items.map((item, index) => (
              <li key={item.fr} className="rounded-xl border border-[var(--line)] p-3">
                <p className="text-sm text-[var(--muted)]">
                  {results[index] ? "🟩" : "🟥"} {item.fr}
                </p>
                {results[index] ? (
                  <p className="mt-1 flex items-center gap-2 text-lg text-[var(--ink)]" lang="ja">
                    {item.answer}
                    <SpeakButton text={item.answer} label="Écouter" size="sm" />
                  </p>
                ) : (
                  <AnswerDiff given={picks[index]} expected={item.answer} />
                )}
                {item.readings?.[item.answer] ? (
                  <p className="mt-1 text-sm text-[var(--muted)]" lang="ja">
                    <span lang="fr">Lecture&nbsp;: </span>
                    {item.readings[item.answer]}
                  </p>
                ) : null}
                {item.lesson ? (
                  <Link href={item.lesson.href} className="link-button mt-1 inline-block text-sm!">
                    📖 Revoir la leçon «&nbsp;{item.lesson.title}&nbsp;» →
                  </Link>
                ) : null}
              </li>
            ))}
          </ol>
        </details>
      </section>
    );
  }

  const position = picks.length;
  const item = items[position];

  return (
    <section ref={panelRef} className="panel" aria-label="Défi du jour">
      <div className="mb-2 flex min-h-6 items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <span>
          Question {position + 1} / {items.length} · <span className="font-semibold">{item.level}</span>
        </span>
        <ComboBadge combo={combo} />
      </div>
      <ol className="mb-3 flex gap-1" aria-hidden="true">
        {items.map((entry, index) => (
          <li
            key={entry.fr}
            className={`h-2 flex-1 rounded-full ${
              index < picks.length
                ? results[index]
                  ? "bg-[var(--success)]"
                  : "bg-[var(--accent)]"
                : index === position
                  ? "bg-[var(--ink)]"
                  : "bg-[var(--tint)]"
            }`}
          />
        ))}
      </ol>
      <div key={item.fr} className="fade-in-up rounded-2xl border border-[var(--line)] bg-[var(--tint)] p-3 sm:p-4">
        <p className="eyebrow">Comment dit-on en japonais&#8239;?</p>
        <p className="mt-1 text-lg font-semibold text-[var(--ink)] sm:text-xl">{item.fr}</p>
      </div>
      <div className="mt-3 grid gap-2">
        {item.choices.map((choice, index) => (
          <button
            key={choice}
            type="button"
            onClick={() => choose(choice)}
            lang="ja"
            // Choix longs (N3) un peu plus petits sur téléphone : avec la lecture,
            // quatre phrases sur deux lignes dépassaient l'écran.
            className={`flex min-h-11 cursor-pointer items-center justify-between rounded-xl border border-[var(--line-strong)] bg-[var(--paper)] px-4 py-2 text-left text-lg text-[var(--ink)] transition hover:border-[var(--ink)] ${choice.length > 14 ? "max-md:px-3 max-md:py-1.5 max-md:text-base" : ""}`}
          >
            <span className="flex items-center gap-3">
              <span className="kbd shrink-0 max-md:hidden" aria-hidden="true">
                {index + 1}
              </span>
              <span className="flex flex-col">
                {choice}
                {/* Lecture en kana : un débutant peut lire les kanji sans que ça donne la réponse. */}
                {item.readings?.[choice] ? (
                  <span className="text-xs text-[var(--muted)]">{item.readings[choice]}</span>
                ) : null}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
