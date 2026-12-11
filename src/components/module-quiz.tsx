"use client";

import { useRef, useState } from "react";

import { ChoiceMark } from "@/components/choice-mark";
import { ComboBadge, useCombo } from "@/components/combo";
import { celebrate, reportAchievement } from "@/lib/achievements/achievement-store";
import { MarkedText } from "@/components/marked-text";
import { SpeakButton } from "@/components/speak-button";
import { useChoiceKeys } from "@/components/use-choice-keys";
import type { ModuleQuizItem } from "@/lib/course/module-quiz";
import { shuffle } from "@/lib/shuffle";

// Exercice de fin de module : quelques questions pour vérifier qu'on a retenu
// la partie (ou les mots) avant de passer à la suite. Facultatif, sans
// compte : le score n'est pas enregistré. Questions mélangées à chaque reprise.
export function ModuleQuiz({ title, items }: { title: string; items: ModuleQuizItem[] }) {
  // Premier tour dans l'ordre de la leçon (même rendu serveur et navigateur).
  const [series, setSeries] = useState(items);
  const [position, setPosition] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [missed, setMissed] = useState<ModuleQuizItem[]>([]);
  const { combo, register } = useCombo();
  const panelRef = useRef<HTMLElement>(null);
  useChoiceKeys({
    ref: panelRef,
    choices: isDone ? [] : (series[position]?.choices ?? []),
    answered: chosen !== null,
    onChoose: (choice) => choose(choice),
    onNext: () => next(),
  });

  if (items.length === 0) {
    return null;
  }

  const item = series[position];
  const isAnswered = chosen !== null;

  function choose(choice: string) {
    if (isAnswered) return;
    setChosen(choice);
    register(choice === item.answer);
    if (choice === item.answer) setScore(score + 1);
    else setMissed([...missed, item]);
  }

  function next() {
    setChosen(null);
    if (position + 1 >= series.length) {
      setIsDone(true);
      // Sans-faute sur le quiz entier (pas sur la reprise des seules erreurs) : on fête ça.
      if (missed.length === 0 && series.length === items.length) {
        celebrate();
        reportAchievement({ type: "perfect-quiz" });
      }
    } else {
      setPosition(position + 1);
    }
  }

  // onlyMissed : ne refaire que les questions ratées au tour d'avant.
  function restart(onlyMissed = false) {
    setSeries(shuffle(onlyMissed ? missed : items).map((entry) => ({ ...entry, choices: shuffle(entry.choices) })));
    setMissed([]);
    setPosition(0);
    setScore(0);
    setChosen(null);
    setIsDone(false);
  }

  return (
    <section ref={panelRef} className="panel border-dashed!" aria-label={title}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-bold text-[var(--ink)]">✅ {title}</p>
        <p className="flex items-center gap-2 text-sm text-[var(--muted)]">
          {isDone ? null : <ComboBadge combo={combo} />}
          {isDone ? `${score} / ${series.length}` : `Question ${position + 1} / ${series.length}`}
        </p>
      </div>

      {isDone ? (
        <div className="fade-in-up mt-3" role="status">
          <p className="text-[var(--ink)]">
            {score === series.length
              ? "Parfait, tu as tout retenu\u202F!"
              : score >= series.length / 2
                ? "Pas mal\u202F! Relis les points manqués, puis recommence."
                : "Relis le module, puis recommence\u00A0: ça viendra."}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {missed.length > 0 ? (
              <button type="button" onClick={() => restart(true)} className="primary-button">
                Revoir mes erreurs ({missed.length}) ↺
              </button>
            ) : null}
            <button type="button" onClick={() => restart()} className="secondary-button">
              Tout recommencer ↺
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-3 rounded-2xl bg-[var(--tint)] p-4">
            <p
              className={`${item.promptLang === "ja" ? "text-xl" : "text-lg"} font-semibold text-[var(--ink)]`}
              lang={item.promptLang}
            >
              {item.prompt}
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">{item.hint}</p>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {item.choices.map((choice, index) => {
              const isRight = isAnswered && choice === item.answer;
              const isWrongPick = isAnswered && choice === chosen && !isRight;
              return (
                <button
                  key={choice}
                  type="button"
                  onClick={() => choose(choice)}
                  disabled={isAnswered}
                  lang={item.choicesLang}
                  className={`flex min-h-11 cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-left text-[var(--ink)] transition disabled:cursor-default ${
                    isRight
                      ? "border-[var(--success)] bg-[var(--success-soft)]"
                      : isWrongPick
                        ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                        : "border-[var(--line-strong)] bg-[var(--paper)] hover:border-[var(--ink)]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="kbd shrink-0 max-md:hidden" aria-hidden="true">
                      {index + 1}
                    </span>
                    {choice}
                  </span>
                  <ChoiceMark right={isRight} wrong={isWrongPick} />
                </button>
              );
            })}
          </div>
          {isAnswered ? (
            <div className="fade-in-up mt-3 flex flex-wrap items-center gap-3" role="status">
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[var(--ink)]">
                  {chosen === item.answer ? (
                    "Bonne réponse\u202F!"
                  ) : (
                    <>
                      Il fallait{" "}
                      <span lang={item.choicesLang} className="font-bold text-[var(--success-dark)]">
                        {item.answer}
                      </span>
                      , pas{" "}
                      <span lang={item.choicesLang} className="line-through decoration-[var(--accent)]">
                        {chosen}
                      </span>
                      .
                    </>
                  )}
                </p>
                {/* Après une erreur : la règle de la partie, comme un mini-rappel de cours. */}
                {chosen !== item.answer && item.rule ? (
                  <p className="mt-1 rounded-lg bg-[var(--tint)] px-2 py-1 text-sm text-[var(--ink)]">
                    <span className="font-semibold">Rappel&nbsp;: </span>
                    <MarkedText text={item.rule} />
                  </p>
                ) : null}
                {item.solution ? (
                  <>
                    <p className="mt-1 flex items-center gap-2 text-[var(--ink)]" lang="ja">
                      {item.solution.ja}
                      <SpeakButton
                        text={item.solution.reading ?? item.solution.ja}
                        label="Écouter la phrase"
                        size="sm"
                      />
                    </p>
                    {item.solution.romaji ? (
                      <p className="text-sm text-[var(--accent-dark)] italic">{item.solution.romaji}</p>
                    ) : null}
                  </>
                ) : null}
              </div>
              <button type="button" onClick={next} className="primary-button">
                {position + 1 >= series.length ? "Voir mon score" : "Suivante →"}
              </button>
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}
