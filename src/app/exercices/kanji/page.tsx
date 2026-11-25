"use client";

import Link from "next/link";
import { useState } from "react";

import { KanjiWritingExercise } from "@/components/kanji-writing-exercise";
import { ResponsiveChoice } from "@/components/reference-toolbar";
import { TranslationExercise } from "@/components/translation-exercise";
import { ExerciseOptions, ExerciseSessionProvider } from "@/components/exercise-session";

type Mode = "kanji" | "kanji-reading" | "kanji-writing";

const MODES: Array<{ value: Mode; label: string }> = [
  { value: "kanji", label: "Kanji → français" },
  { value: "kanji-reading", label: "Kanji → lecture" },
  { value: "kanji-writing", label: "Écrire le kanji" },
];

export default function KanjiExercisePage() {
  const [mode, setMode] = useState<Mode>("kanji");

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
            <h1 className="mt-1 text-[var(--ink)] sm:mt-3">Exercice de kanji</h1>
            <ExerciseOptions>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)] max-md:hidden sm:mt-3">
                Retrouve les kanji par niveau, et ceux que tu maîtrises déjà, sur la{" "}
                <Link href="/kanji" className="link-button text-sm!">
                  page Kanji
                </Link>
                .
              </p>
              <div className="mt-2 sm:mt-4">
                <ResponsiveChoice options={MODES} value={mode} onChange={setMode} label="Sens de l'exercice" />
              </div>
            </ExerciseOptions>
          </header>

          {/* key : changer de sens repart d'une session neuve. */}
          {mode === "kanji-writing" ? <KanjiWritingExercise /> : <TranslationExercise key={mode} source={mode} />}
        </div>
      </ExerciseSessionProvider>
    </main>
  );
}
