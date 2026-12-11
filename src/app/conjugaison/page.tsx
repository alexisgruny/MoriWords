"use client";

import Link from "next/link";
import { useState } from "react";

import { MasteryLegend, MasteryNote, masteryClass, masteryLabel, useMastery } from "@/components/mastery";
import { ScrollList } from "@/components/paged-list";
import { Chevron, NoResults, ReferenceToolbar } from "@/components/reference-toolbar";
import { SpeakButton } from "@/components/speak-button";
import { conjugationForms, filterConjugationForms } from "@/lib/conjugation/forms";
import { GRAMMAR_LEVELS, type GrammarLevel } from "@/lib/grammar/points";
import { jlptBadgeClass } from "@/lib/jlpt-badge";

const counts = Object.fromEntries(
  GRAMMAR_LEVELS.map((level) => [level, conjugationForms.filter((form) => form.level === level).length]),
) as Record<GrammarLevel, number>;

// Page de référence de conjugaison : formes classées par niveau JLPT, avec
// filtre par niveau, recherche libre et exemples traduits. Même structure que
// la page Grammaire (src/app/grammaire/page.tsx), sur un référentiel distinct
// (src/lib/conjugation/forms.ts). L'exercice associé vit sur sa propre
// sous-page (/exercices/conjugaison).
export default function ConjugationPage() {
  const [level, setLevel] = useState<GrammarLevel | "all">("N5");
  const [query, setQuery] = useState("");

  const results = filterConjugationForms(conjugationForms, level, query);
  const mastery = useMastery("conjugation");

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="fade-in-up mb-3 flex items-center justify-between gap-3 sm:mb-6 md:flex-wrap md:items-end md:gap-4">
          <div>
            <p className="eyebrow mb-1 max-md:hidden">Référence</p>
            <h1 className="text-[var(--ink)] max-md:text-xl!">Conjugaison par niveau JLPT</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)] max-md:hidden sm:mt-3">
              Les formes verbales et adjectivales à connaître de N5 à N1, avec leur règle de formation et des exemples
              traduits. Choisis un niveau ou cherche un mot-clé (en japonais ou en français). Le
              <Link href="/guides/conjugaison-japonaise" className="link-button text-sm!">
                guide de la conjugaison
              </Link>{" "}
              explique les trois groupes de verbes.
            </p>
          </div>
          <Link
            href="/exercices/conjugaison"
            className="primary-button shrink-0 max-md:min-h-0! max-md:py-2! max-md:text-sm!"
          >
            S&apos;exercer →
          </Link>
        </header>

        <section className="panel">
          <ReferenceToolbar
            level={level}
            onLevelChange={setLevel}
            counts={counts}
            total={conjugationForms.length}
            query={query}
            onQueryChange={setQuery}
            placeholder="Forme ou sens (ex. たい)"
            searchLabel="Rechercher une forme de conjugaison"
          />

          <p className="mb-4 text-sm text-[var(--muted)] max-md:hidden">
            {results.length} forme{results.length > 1 ? "s" : ""}
          </p>

          <MasteryLegend items={mastery} />

          {results.length > 0 ? (
            <ScrollList
              items={results}
              resetKey={`${level}|${query}`}
              label="formes"
              className="grid grid-cols-1 gap-2 sm:gap-3 lg:grid-cols-2"
              render={(form) => (
                <details
                  key={form.id}
                  title={masteryLabel(mastery[form.name])}
                  className={`token-card group mb-0! max-md:py-3! ${masteryClass(mastery[form.name])}`}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                    <span className="min-w-0">
                      <span className="eyebrow max-md:hidden">
                        {form.category}
                        <MasteryNote stat={mastery[form.name]} />
                      </span>
                      <span className="mt-1 block text-base font-semibold text-[var(--ink)] max-md:mt-0 max-md:truncate sm:text-lg">
                        {form.name}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      <span className={jlptBadgeClass(form.level)}>{form.level}</span>
                      <Chevron />
                    </span>
                  </summary>

                  <div className="mt-4 border-t border-[var(--line)] pt-4">
                    <p className="eyebrow">Formation</p>
                    <p className="mt-1 inline-block rounded-lg bg-[var(--tint)] px-3 py-1.5 text-sm text-[var(--ink)]">
                      {form.formation}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)] sm:mt-3">{form.explanation}</p>

                    <span className="mt-4 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/exercices/conjugaison?forme=${encodeURIComponent(form.id)}`}
                        className="secondary-button inline-flex text-sm!"
                      >
                        S&apos;entraîner sur cette forme →
                      </Link>
                      <Link href={`/conjugaison/${form.id}`} className="link-button text-sm!">
                        Fiche complète et tableau
                      </Link>
                    </span>

                    <p className="eyebrow mt-4">Exemples</p>
                    <ul className="mt-2 flex flex-col gap-2">
                      {form.examples.map((example) => (
                        <li
                          key={`${example.base}-${example.conjugated}`}
                          className="border-l-2 border-[var(--accent)] py-1 pl-3"
                        >
                          <p className="flex flex-wrap items-baseline gap-x-2 text-base text-[var(--ink)]" lang="ja">
                            <span className="text-sm text-[var(--muted)]">{example.base}</span>
                            <span className="text-[var(--muted)]" aria-hidden="true">
                              →
                            </span>
                            <span className="font-semibold">{example.conjugated}</span>
                            {example.reading ? (
                              <span className="text-sm text-[var(--muted)]">({example.reading})</span>
                            ) : null}
                            <SpeakButton text={example.conjugated} label="Écouter" size="sm" className="self-center" />
                          </p>
                          <p className="mt-1 text-sm text-[var(--muted)]">{example.meaning}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              )}
            />
          ) : (
            <NoResults
              title="Aucune forme ne correspond."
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
