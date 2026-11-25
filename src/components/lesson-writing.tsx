"use client";

import { type FormEvent, useState } from "react";

import { AnswerDiff } from "@/components/answer-diff";
import { ComboBadge, useCombo } from "@/components/combo";
import { KanaInput } from "@/components/games/kana-input";
import { RestartNotice } from "@/components/lesson-quiz";
import { SpeakButton } from "@/components/speak-button";
import type { LessonWriteQuestion } from "@/lib/course/lessons";
import { similarity } from "@/lib/course/answer-diff";
import { isWrittenAnswerCorrect } from "@/lib/course/writing-check";
import { shuffle } from "@/lib/shuffle";

// Ordre de la série suivante : les phrases ratées d'abord, puis les autres.
function nextOrder(count: number, missed: number[]): number[] {
  const indexes = Array.from({ length: count }, (_, index) => index);
  return [...shuffle(missed), ...shuffle(indexes.filter((index) => !missed.includes(index)))];
}

// Exercice écrit d'une leçon : la phrase française, à écrire en japonais.
// Le romaji tapé devient des kana ; le clavier japonais (kanji) marche aussi.
// Corrigé dans le navigateur, sans Claude. Comme le QCM : trop d'erreurs pour
// atteindre goal dans la série, on repart du début (onRestart remet le compteur à zéro).
export function LessonWriting({
  questions,
  onAnswered,
  goal,
  onRestart,
}: {
  questions: LessonWriteQuestion[];
  onAnswered: (correct: boolean) => void;
  goal?: number;
  onRestart?: () => void;
}) {
  // Première série dans l'ordre de la leçon (même rendu serveur et navigateur).
  const [order, setOrder] = useState(() => questions.map((_, index) => index));
  const [position, setPosition] = useState(0);
  const [missed, setMissed] = useState<number[]>([]);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<boolean | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const mustRestart = goal !== undefined && mistakes > questions.length - goal;
  const { combo, register } = useCombo();

  const questionIndex = order[position];
  const question = questions[questionIndex];
  const expected = question.answers[0];
  const kanaVersion = question.answers.find((answer) => answer !== expected);
  // Réponse acceptée la plus proche de ce qui a été tapé (en kana ou en
  // kanji) : la comparaison n'a de sens qu'avec la même écriture.
  const closest = [...question.answers].sort((a, b) => similarity(input.trim(), b) - similarity(input.trim(), a))[0];

  function check(event: FormEvent) {
    event.preventDefault();
    if (result !== null || !input.trim()) {
      return;
    }
    const correct = isWrittenAnswerCorrect(input, question.answers);
    setResult(correct);
    register(correct);
    if (!correct) {
      setMistakes(mistakes + 1);
      setMissed([...missed, questionIndex]);
    }
    onAnswered(correct);
  }

  function next() {
    setResult(null);
    setInput("");
    if (mustRestart || position + 1 >= questions.length) {
      setMistakes(0);
      setOrder(nextOrder(questions.length, missed));
      setMissed([]);
      setPosition(0);
      if (mustRestart) {
        onRestart?.();
      }
    } else {
      setPosition(position + 1);
    }
  }

  return (
    <div className="panel">
      <p className="mb-1 flex min-h-6 items-center justify-between gap-2 text-xs text-[var(--muted)]">
        <span>
          Phrase {position + 1} / {questions.length}
        </span>
        <ComboBadge combo={combo} />
      </p>
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--tint)] p-3 sm:p-4">
        <p className="eyebrow">Écris en japonais</p>
        <p className="mt-1 text-lg font-semibold text-[var(--ink)] sm:text-xl">{question.fr}</p>
      </div>

      <form onSubmit={check} className="mt-4 flex flex-col gap-2">
        <div className="flex gap-2">
          <KanaInput value={input} onChange={setInput} label="Ta phrase en japonais" maxLength={60} />
          <button type="submit" disabled={result !== null || !input.trim()} className="primary-button shrink-0">
            Vérifier
          </button>
        </div>
        <p className="text-xs text-[var(--muted)]">
          Tape en romaji («&nbsp;watashi&nbsp;» devient わたし) ou avec le clavier japonais.
        </p>
      </form>

      {result !== null ? (
        <div
          className={`fade-in-up mt-4 rounded-2xl border p-4 ${
            result
              ? "border-[var(--success)] bg-[var(--success-soft)]"
              : "border-[var(--accent)] bg-[var(--accent-soft)]"
          }`}
          role="status"
        >
          {result ? (
            <>
              <p className="font-bold text-[var(--ink)]">Bonne réponse&#8239;!</p>
              <p className="mt-1 flex items-center gap-2 text-lg text-[var(--ink)]" lang="ja">
                {expected}
                <SpeakButton text={kanaVersion ?? expected} label="Écouter la réponse" size="sm" />
              </p>
            </>
          ) : (
            <>
              <p className="font-bold text-[var(--ink)]">Pas tout à fait, regarde la différence&nbsp;:</p>
              <AnswerDiff given={input.trim()} expected={closest} speakText={kanaVersion ?? expected} />
            </>
          )}
          {kanaVersion ? (
            // L'autre écriture de la bonne réponse (kanji ou kana).
            <p className="mt-1 text-sm text-[var(--muted)]" lang="ja">
              {result || closest === expected ? kanaVersion : expected}
            </p>
          ) : null}
          {mustRestart ? null : (
            <button type="button" onClick={next} className="primary-button mt-3">
              Phrase suivante →
            </button>
          )}
        </div>
      ) : null}
      {result !== null && mustRestart ? <RestartNotice mistakes={mistakes} onRestart={next} /> : null}
    </div>
  );
}
