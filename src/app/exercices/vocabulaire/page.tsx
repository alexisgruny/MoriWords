import Link from "next/link";

import { TranslationExercise } from "@/components/translation-exercise";
import { ExerciseOptions, ExerciseSessionProvider } from "@/components/exercise-session";

export default function VocabularyExercisePage() {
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
            <h1 className="mt-1 text-[var(--ink)] sm:mt-3">Exercice sur mon vocabulaire</h1>
            <ExerciseOptions>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)] max-md:hidden sm:mt-3">
                Basé sur les mots déjà ajoutés à tes{" "}
                <Link href="/decks" className="link-button text-sm!">
                  decks
                </Link>
                .
              </p>
            </ExerciseOptions>
          </header>

          <TranslationExercise source="examples" />
        </div>
      </ExerciseSessionProvider>
    </main>
  );
}
