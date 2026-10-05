"use client";

import Link from "next/link";
import { useState } from "react";

import { MasteryLegend, MasteryNote, masteryClass, masteryLabel, useMastery } from "@/components/mastery";
import { NoResults, ReferenceToolbar } from "@/components/reference-toolbar";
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
    <main className="flex-1 px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="fade-in-up mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-1">Référence</p>
            <h1 className="text-[var(--ink)]">Grammaire par niveau JLPT</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">
              Les structures à connaître de N5 à N1. Ouvre un point pour sa règle, ses exemples
              (lecture, romaji, audio) et le piège à éviter. Choisis un niveau ou cherche un motif.
            </p>
          </div>
          <Link href="/exercices/grammaire" className="primary-button shrink-0">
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
            placeholder="Rechercher un motif ou un sens (ex. ながら, parce que)"
            searchLabel="Rechercher un point de grammaire"
          />

          <p className="mb-4 text-sm text-[var(--muted)]">
            {results.length} point{results.length > 1 ? "s" : ""}
          </p>

          <MasteryLegend items={mastery} />

          {results.length > 0 ? (
            <div className="grid gap-3">
              {results.map((point) => (
                <Link
                  key={point.id}
                  href={`/grammaire/${point.id}`}
                  title={masteryLabel(mastery[point.pattern])}
                  className={`token-card mb-0! flex items-center justify-between gap-3 transition hover:border-[var(--accent)] ${masteryClass(mastery[point.pattern])}`}
                >
                  <span className="min-w-0">
                    <span className="text-xl font-semibold text-[var(--ink)]" lang="ja">
                      {point.pattern}
                    </span>
                    <span className="mt-1 block text-sm text-[var(--muted)]">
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
              ))}
            </div>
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
