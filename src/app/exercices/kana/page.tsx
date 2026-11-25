"use client";

import Link from "next/link";
import { useState } from "react";

import { KanaQuiz } from "@/components/kana-quiz";
import { KanaWritingQuiz } from "@/components/kana-writing-quiz";
import { ResponsiveChoice } from "@/components/reference-toolbar";
import { ExerciseOptions, ExerciseSessionProvider } from "@/components/exercise-session";

type Mode = "read" | "choice" | "write";

const MODES: Array<{ value: Mode; label: string }> = [
  { value: "read", label: "Lire" },
  { value: "choice", label: "QCM" },
  { value: "write", label: "Écrire" },
];

export default function KanaExercisePage() {
  const [mode, setMode] = useState<Mode>("read");

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <ExerciseSessionProvider>
        <div className="mx-auto max-w-3xl">
          <header className="mb-3 sm:mb-8">
            <p className="text-sm">
              <Link href="/exercices" className="link-button text-sm!">
                ← Tous les exercices
              </Link>
            </p>
            <h1 className="mt-1 text-[var(--ink)] sm:mt-3">Exercice de hiragana et katakana</h1>
            <ExerciseOptions>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)] max-md:hidden sm:mt-3">
                Retrouve tous les kana et ceux que tu maîtrises déjà sur la{" "}
                <Link href="/kana" className="link-button text-sm!">
                  page Kana
                </Link>
                .
              </p>
              <div className="mt-2 sm:mt-4">
                <ResponsiveChoice options={MODES} value={mode} onChange={setMode} label="Type d'exercice" />
              </div>
            </ExerciseOptions>
          </header>

          {mode === "write" ? (
            <KanaWritingQuiz />
          ) : (
            <KanaQuiz key={mode} format={mode === "choice" ? "choice" : "type"} />
          )}
        </div>
      </ExerciseSessionProvider>
    </main>
  );
}
