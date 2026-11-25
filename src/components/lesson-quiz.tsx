"use client";

import { useRef, useState } from "react";

import { AnswerDiff } from "@/components/answer-diff";
import { ChoiceMark } from "@/components/choice-mark";
import { ComboBadge, useCombo } from "@/components/combo";
import { SpeakButton } from "@/components/speak-button";
import { useChoiceKeys } from "@/components/use-choice-keys";
import { similarity } from "@/lib/course/answer-diff";
import { frenchSpacing } from "@/lib/french-typography";
import type { LessonQuestion } from "@/lib/course/lessons";
import { shuffle } from "@/lib/shuffle";

type Round = { question: LessonQuestion; choices: string[] };

// Choix d'une question : la bonne réponse, ses pièges (erreurs typiques),
// complétés si besoin par les réponses d'autres questions de la leçon, les
// plus ressemblantes d'abord (même début ou même fin) : un leurre sans aucun
// rapport s'élimine sans réfléchir.
// random = false : ordre fixe (tri des choix), identique côté serveur et
// navigateur pour le premier affichage (sinon erreur d'hydratation React).
function buildRound(question: LessonQuestion, all: LessonQuestion[], random: boolean): Round {
  const others = all
    .map((other) => other.answer)
    .filter((answer) => answer !== question.answer && !question.wrong.includes(answer))
    .sort((a, b) => similarity(b, question.answer) - similarity(a, question.answer));
  // Mélange parmi les trois plus proches seulement, pour varier sans perdre en qualité.
  const closest = random ? [...shuffle(others.slice(0, 3)), ...others.slice(3)] : others;
  const wrong = [...question.wrong, ...closest].slice(0, 3);
  const choices = [question.answer, ...wrong];
  return { question, choices: random ? shuffle(choices) : choices.sort((a, b) => a.localeCompare(b, "ja")) };
}

// missed : questions ratées dans la série d'avant, reposées en premier
// (on retient mieux ce qu'on revoit juste après l'avoir raté).
function buildSeries(questions: LessonQuestion[], random: boolean, missed: string[] = []): Round[] {
  const ordered = random
    ? [
        ...shuffle(questions.filter((question) => missed.includes(question.answer))),
        ...shuffle(questions.filter((question) => !missed.includes(question.answer))),
      ]
    : questions;
  return ordered.map((question) => buildRound(question, questions, random));
}

// QCM d'une leçon du parcours : phrase française, 4 phrases japonaises, avec
// uniquement le vocabulaire de la leçon. Corrigé dans le navigateur (sans
// compte, sans Claude). Les questions repartent mélangées une fois finies.
// prompt / choicesLang : « Comment dit-on en japonais ? » et choix en japonais
// par défaut ; en français pour les questions de compréhension d'un texte.
// goal / onRestart : dès que l'objectif ne peut plus être atteint dans la
// série, on repart du début et le compteur de bonnes réponses est remis à zéro.
export function LessonQuiz({
  questions,
  onAnswered,
  goal,
  onRestart,
  prompt = "Comment dit-on en japonais\u202F?",
  choicesLang = "ja",
}: {
  questions: LessonQuestion[];
  onAnswered: (correct: boolean) => void;
  goal?: number;
  onRestart?: () => void;
  prompt?: string;
  choicesLang?: "ja" | "fr";
}) {
  // Première série dans l'ordre de la leçon, les suivantes mélangées.
  const [series, setSeries] = useState<Round[]>(() => buildSeries(questions, false));
  const [position, setPosition] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [missed, setMissed] = useState<string[]>([]);

  const { combo, register } = useCombo();

  const round = series[position];
  const isAnswered = chosen !== null;

  function choose(choice: string) {
    if (isAnswered) {
      return;
    }
    setChosen(choice);
    register(choice === round.question.answer);
    if (choice !== round.question.answer) {
      setMistakes(mistakes + 1);
      setMissed([...missed, round.question.answer]);
    }
    onAnswered(choice === round.question.answer);
  }

  // Trop d'erreurs : l&apos;objectif n&apos;est plus atteignable dans cette série.
  const mustRestart = goal !== undefined && mistakes > series.length - goal;

  function next() {
    setChosen(null);
    if (mustRestart) {
      setSeries(buildSeries(questions, true, missed));
      setPosition(0);
      setMistakes(0);
      setMissed([]);
      onRestart?.();
    } else if (position + 1 >= series.length) {
      setMistakes(0);
      setSeries(buildSeries(questions, true, missed));
      setMissed([]);
      setPosition(0);
    } else {
      setPosition(position + 1);
    }
  }

  const panelRef = useRef<HTMLDivElement>(null);
  useChoiceKeys({
    ref: panelRef,
    choices: round.choices,
    answered: isAnswered,
    onChoose: choose,
    onNext: mustRestart ? undefined : next,
  });

  return (
    <div ref={panelRef} className="panel">
      <p className="mb-1 flex min-h-6 items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <span>
          Question {position + 1} / {series.length}
        </span>
        <ComboBadge combo={combo} />
      </p>
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--tint)] p-3 sm:p-4">
        <p className="eyebrow">{frenchSpacing(prompt)}</p>
        <p className="mt-1 text-lg font-semibold text-[var(--ink)] sm:text-xl">{frenchSpacing(round.question.fr)}</p>
      </div>

      <div className="mt-3 grid gap-2 sm:mt-4">
        {round.choices.map((choice, index) => {
          const isRight = isAnswered && choice === round.question.answer;
          const isWrongPick = isAnswered && choice === chosen && !isRight;
          return (
            <button
              key={choice}
              type="button"
              onClick={() => choose(choice)}
              disabled={isAnswered}
              lang={choicesLang}
              className={`flex min-h-11 cursor-pointer items-center justify-between rounded-xl border px-4 py-2 text-left sm:min-h-12 sm:py-2.5 ${choicesLang === "ja" ? "text-lg" : ""} text-[var(--ink)] transition disabled:cursor-default ${
                isRight
                  ? "border-[var(--success)] bg-[var(--success-soft)]"
                  : isWrongPick
                    ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                    : "border-[var(--line-strong)] bg-[var(--paper)] hover:border-[var(--ink)]"
              }`}
            >
              <span className="flex items-center gap-3">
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
        <div className="fade-in-up mt-3 flex flex-wrap items-center gap-3 sm:mt-4" role="status">
          {chosen !== round.question.answer && choicesLang === "ja" && chosen ? (
            // Erreur : ce qui change entre le piège choisi et la bonne réponse.
            <div className="w-full">
              <p className="font-bold text-[var(--ink)]">Pas tout à fait, regarde la différence&nbsp;:</p>
              <AnswerDiff given={chosen} expected={round.question.answer} />
            </div>
          ) : (
            <>
              <p className="font-bold text-[var(--ink)]">
                {chosen === round.question.answer
                  ? "Bonne réponse\u202F!"
                  : "Pas tout à fait\u00A0: la bonne réponse est en vert."}
              </p>
              {choicesLang === "ja" ? (
                <SpeakButton text={round.question.answer} label="Écouter la bonne réponse" size="sm" />
              ) : null}
            </>
          )}
          {mustRestart ? null : (
            <button type="button" onClick={next} className="primary-button ml-auto">
              Question suivante →
            </button>
          )}
        </div>
      ) : null}
      {isAnswered && mustRestart ? <RestartNotice mistakes={mistakes} onRestart={next} /> : null}
    </div>
  );
}

// Série ratée : on l'explique, puis on recommence depuis le début.
export function RestartNotice({ mistakes, onRestart }: { mistakes: number; onRestart: () => void }) {
  return (
    <div className="fade-in-up mt-4 rounded-2xl border border-[var(--accent)] bg-[var(--accent-soft)] p-4" role="alert">
      <p className="font-bold text-[var(--ink)]">
        {mistakes} erreurs&nbsp;: l&apos;objectif n&apos;est plus atteignable sur cette série.
      </p>
      <p className="mt-1 text-sm text-[var(--ink)]">
        On reprend depuis le début, et le compteur de bonnes réponses repart à zéro. Relis la leçon si besoin&#8239;!
      </p>
      <button type="button" onClick={onRestart} className="primary-button mt-3">
        Recommencer depuis le début ↺
      </button>
    </div>
  );
}
