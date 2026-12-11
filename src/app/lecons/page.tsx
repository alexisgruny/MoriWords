import type { Metadata } from "next";
import Link from "next/link";

import { COURSES } from "@/lib/course/courses";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cours de japonais en français, du débutant au JLPT N1 · MoriWords",
  description:
    "Des cours de japonais gratuits en français, du débutant au JLPT N1\u00A0: grammaire, vocabulaire, kanji et exercices corrigés, leçon par leçon.",
  path: "/lecons",
});

// Onglet « Leçons » : les cours du plus facile au plus avancé.
export default function CoursesPage() {
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:gap-6">
        <header className="fade-in-up">
          <p className="eyebrow mb-1 max-md:hidden">Apprendre</p>
          <h1 className="text-[var(--ink)]">Leçons par niveau</h1>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)] sm:mt-3">
            Des cours courts en français, de plus en plus avancés&nbsp;: à chaque leçon, une règle de grammaire
            expliquée, du vocabulaire, des exemples à écouter et un exercice pour la valider. Lisibles sans compte.
            <span className="max-md:hidden">
              {" "}
              Pour choisir ton niveau, lis le{" "}
              <Link href="/guides/niveaux-jlpt" className="link-button text-sm!">
                guide des niveaux du JLPT
              </Link>
              .
            </span>
          </p>
        </header>

        <ol className="flex flex-col gap-3">
          {COURSES.map((course, index) => (
            <li key={course.id}>
              <Link
                href={course.basePath}
                className="panel flex items-center gap-4 transition hover:border-[var(--ink)] max-md:py-3! sm:items-start"
              >
                <span className="step-number shrink-0" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-xs font-semibold text-[var(--accent-dark)]">
                    {course.level} · {course.lessons.length} leçons
                  </span>
                  <span className="text-lg font-bold text-[var(--ink)]">{course.title}</span>
                  <span className="mt-1 hidden text-sm text-[var(--muted)] sm:block">{course.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
