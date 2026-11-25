import Link from "next/link";

import { TranslationExercise } from "@/components/translation-exercise";
import { conjugationForms } from "@/lib/conjugation/forms";
import { ExerciseOptions, ExerciseSessionProvider } from "@/components/exercise-session";

export default async function ConjugationExercisePage({ searchParams }: PageProps<"/exercices/conjugaison">) {
  const { forme: formId } = await searchParams;
  const form = conjugationForms.find((candidate) => candidate.id === formId);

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
            <h1 className="mt-1 text-[var(--ink)] sm:mt-3">
              {form ? "S'entraîner sur une forme" : "Exercice de conjugaison"}
            </h1>
            {form ? <p className="mt-2 text-lg font-semibold text-[var(--ink)]">{form.name}</p> : null}
            <ExerciseOptions>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)] max-md:hidden sm:mt-3">
                Retrouve les formes de conjugaison par niveau sur la{" "}
                <Link href="/conjugaison" className="link-button text-sm!">
                  page Conjugaison
                </Link>
                .
              </p>
            </ExerciseOptions>
          </header>

          {form ? (
            <TranslationExercise key={form.id} source="conjugation" focusIn={[form.name]} defaultFormat="choice" />
          ) : (
            <TranslationExercise source="conjugation" />
          )}
        </div>
      </ExerciseSessionProvider>
    </main>
  );
}
