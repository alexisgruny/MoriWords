"use client";

import Link from "next/link";
import { useState } from "react";

import { MasteryLegend, MasteryNote, masteryClass, masteryLabel, useMastery } from "@/components/mastery";
import { NoResults, ReferenceToolbar } from "@/components/reference-toolbar";
import { ScrollList } from "@/components/paged-list";
import {
  GRAMMAR_LEVELS,
  type GrammarLevel,
  filterGrammarPoints,
  grammarPoints,
} from "@/lib/grammar/points";
import { jlptBadgeClass } from "@/lib/jlpt-badge";

const counts = Object.fromEntries(
  GRAMMAR_LEVELS.map((level) => [level, grammarPoints.filter((point) => point.level === level).length]),
) as Record<GrammarLevel, number>;

// Page de référence de grammaire : points classés par niveau JLPT, avec
// filtre par niveau et recherche libre ; chaque point a sa page au format des
// leçons (/grammaire/<id>). L'exercice associé vit sur /exercices/grammaire.
export default function GrammarPage() {
  const [level, setLevel] = useState<GrammarLevel | "all">("N5");
  const [query, setQuery] = useState("");

  const results = filterGrammarPoints(grammarPoints, level, query);
  const mastery = useMastery("grammar");

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="fade-in-up mb-3 flex items-center justify-between gap-3 sm:mb-6 md:flex-wrap md:items-end md:gap-4">
          <div>
            <p className="eyebrow mb-1 max-md:hidden">Référence</p>
            <h1 className="text-[var(--ink)] max-md:text-xl!">Grammaire par niveau JLPT</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)] max-md:hidden sm:mt-3">
              Les structures à connaître de N5 à N1. Ouvre un point pour sa règle, ses exemples
              (lecture, romaji, audio) et le piège à éviter. Choisis un niveau ou cherche un motif.
              Pour démarrer, lis le <Link href="/guides/particules-japonaises" className="link-button text-sm!">guide des particules</Link>.
            </p>
          </div>
          <Link href="/exercices/grammaire" className="primary-button shrink-0 max-md:min-h-0! max-md:py-2! max-md:text-sm!">
            S&apos;exercer →
          </Link>
        </header>

        <section className="panel">
          <ReferenceToolbar
            level={level}
            onLevelChange={setLevel}
            counts={counts}
            total={grammarPoints.length}
            query={query}
            onQueryChange={setQuery}
            placeholder="Motif ou sens (ex. ながら)"
            searchLabel="Rechercher un point de grammaire"
          />

          <p className="mb-4 text-sm text-[var(--muted)] max-md:hidden">
            {results.length} point{results.length > 1 ? "s" : ""}
          </p>

          <MasteryLegend items={mastery} />

          {results.length > 0 ? (
            <ScrollList
              items={results}
              resetKey={`${level}|${query}`}
              label="points de grammaire"
              className="grid grid-cols-1 gap-2 sm:gap-3"
              render={(point) => (
                <Link
                  key={point.id}
                  href={`/grammaire/${point.id}`}
                  title={masteryLabel(mastery[point.pattern])}
                  className={`token-card mb-0! flex items-center justify-between gap-3 transition hover:border-[var(--accent)] max-md:py-2.5! ${masteryClass(mastery[point.pattern])}`}
                >
                  <span className="min-w-0">
                    <span className="text-lg font-semibold text-[var(--ink)] sm:text-xl" lang="ja">
                      {point.pattern}
                    </span>
                    <span className="mt-1 block text-sm text-[var(--muted)] max-md:mt-0 max-md:truncate">
                      {point.meaning}
                      <MasteryNote stat={mastery[point.pattern]} />
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    <span className={jlptBadgeClass(point.level)}>{point.level}</span>
                    <span className="text-[var(--muted)]" aria-hidden="true">
                      →
                    </span>
                  </span>
                </Link>
              )}
            />
          ) : (
            <NoResults
              title="Aucun point ne correspond."
              onReset={() => {
                setLevel("all");
                setQuery("");
              }}
            />
          )}
        </section>
      </div>
    </main>
  );
}
