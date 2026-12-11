"use client";

import { useState } from "react";

import { SessionSummary, useReportRunning } from "@/components/exercise-session";
import { AddKanjiToDeck } from "@/components/add-kanji-to-deck";
import { ResponsiveChoice } from "@/components/reference-toolbar";
import { WritingCanvas } from "@/components/writing-canvas";
import { authClient } from "@/lib/auth/auth-client";
import { GRAMMAR_LEVELS, type GrammarLevel } from "@/lib/grammar/points";
import { jlptBadgeClass } from "@/lib/jlpt-badge";
import { JLPT_KANJI, type KanjiEntry } from "@/lib/kanji/kanji";
import { shuffle } from "@/lib/shuffle";
import { isWritingSuccess, type WritingResult } from "@/lib/writing/writing";
import { useIsPhone } from "@/components/paged-list";

// Exercice d'écriture des kanji : le sens et les lectures s'affichent,
// l'élève dessine le kanji trait par trait (tirage au hasard par niveau).
export function KanjiWritingExercise() {
  const { data: session } = authClient.useSession();
  const [level, setLevel] = useState<GrammarLevel | "all">("N5");
  const [current, setCurrent] = useState<KanjiEntry | null>(null);
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<WritingResult | null>(null);

  function pickNext(nextLevel: GrammarLevel | "all" = level) {
    const pool = JLPT_KANJI.filter((entry) => nextLevel === "all" || entry.level === nextLevel);
    const candidates = pool.filter((entry) => entry.kanji !== current?.kanji);
    setCurrent(shuffle(candidates)[0] ?? null);
    setRound((value) => value + 1);
    setResult(null);
  }

  // Série lancée : le choix du niveau laisse la place au dessin.
  const running = current !== null;
  useReportRunning(running);
  const isPhone = useIsPhone();

  function handleChangeOptions() {
    setCurrent(null);
    setResult(null);
  }

  function handleComplete(entry: KanjiEntry, written: WritingResult) {
    setResult(written);

    // Avec le modèle affiché, c'est de l'entraînement : rien d'enregistré.
    if (written.assisted || !session) {
      return;
    }

    void fetch("/api/exercise-attempts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source: "kanji-writing", focus: entry.kanji, correct: isWritingSuccess(written) }),
    }).catch(() => undefined);
  }

  return (
    <section className="panel">
      {/* Pendant une série, la consigne laisse la place au dessin sur téléphone. */}
      <p className={`mb-4 text-sm text-[var(--muted)] ${running ? "max-md:hidden" : ""}`}>
        Lis le sens et les lectures, puis dessine le kanji trait par trait. Bloqué&#8239;? Affiche l&apos;ordre des
        traits ou le modèle (l&apos;essai ne compte alors pas).
      </p>

      {running ? (
        <SessionSummary
          summary={level === "all" ? "Tous niveaux" : `Niveau ${level}`}
          onChangeOptions={handleChangeOptions}
        />
      ) : (
        <div className="mb-4 max-md:flex max-md:justify-center">
          {/* Menu déroulant sur téléphone : une ligne au lieu de deux de pastilles. */}
          <ResponsiveChoice
            options={[
              { value: "all" as const, label: "Tous niveaux" },
              ...GRAMMAR_LEVELS.map((candidate) => ({ value: candidate, label: candidate })),
            ]}
            value={level}
            onChange={setLevel}
            label="Niveau JLPT"
          />
        </div>
      )}

      {!current ? (
        <button type="button" onClick={() => pickNext()} className="primary-button">
          Commencer →
        </button>
      ) : (
        <div>
          <div className="mb-2 rounded-2xl border border-[var(--line)] bg-[var(--tint)] p-2.5 text-center sm:mb-4 sm:p-4">
            <div className="flex items-center justify-center gap-2">
              <span className="eyebrow">Écris le kanji qui veut dire</span>
              <span className={jlptBadgeClass(current.level)}>{current.level}</span>
            </div>
            <p className="mt-0.5 text-xl font-bold text-[var(--ink)] sm:mt-1 sm:text-2xl">{current.meaning}</p>
            <p className="mt-1 text-sm text-[var(--muted)]" lang="ja">
              {[...current.onReadings, ...current.kunReadings].join("・")} · {current.strokeCount} trait
              {current.strokeCount > 1 ? "s" : ""}
            </p>
          </div>

          <WritingCanvas
            key={current.kanji + round}
            character={current.kanji}
            size={isPhone ? 186 : undefined}
            onComplete={(written) => handleComplete(current, written)}
          />

          {result ? (
            <div
              className={`fade-in-up mt-2 flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-2.5 text-left sm:mt-4 sm:block sm:p-4 sm:text-center ${
                result.assisted
                  ? "border-[var(--line)] bg-[var(--tint)]"
                  : isWritingSuccess(result)
                    ? "border-[var(--success)] bg-[var(--success-soft)]"
                    : "border-[var(--accent)] bg-[var(--accent-soft)]"
              }`}
              role="status"
            >
              <p className="font-bold text-[var(--ink)]">
                {/* Sur téléphone, le kanji vient d'être tracé juste au-dessus. */}
                <span className="mr-2 text-3xl max-md:hidden" lang="ja">
                  {current.kanji}
                </span>
                {result.assisted
                  ? "Entraînement avec le modèle (non compté)"
                  : result.mistakes === 0
                    ? "Parfait\u202F!"
                    : isWritingSuccess(result)
                      ? "Réussi, avec une petite erreur"
                      : `${result.mistakes} erreurs\u00A0: à retravailler`}
              </p>
              <div className="flex flex-wrap items-center gap-2 sm:mt-3 sm:justify-center">
                <AddKanjiToDeck key={current.kanji} kanji={current.kanji} inline />
                <button type="button" onClick={() => pickNext()} className="primary-button shrink-0">
                  Kanji suivant →
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-3 text-center">
              <button type="button" onClick={() => pickNext()} className="link-button">
                Passer ce kanji
              </button>
            </p>
          )}
        </div>
      )}
    </section>
  );
}
