"use client";

import Link from "next/link";
import { useState } from "react";

import { MasteryLegend, MasteryNote, masteryClass, masteryLabel, useMastery } from "@/components/mastery";
import { ScrollList } from "@/components/paged-list";
import { CompactSelect, FilterChips, SearchField } from "@/components/reference-toolbar";
import { CharacterDialog } from "@/components/character-dialog";
import {
  KANA,
  KANA_GROUP_LABELS,
  type KanaEntry,
  type KanaGroup,
  type KanaScript,
  filterKana,
  kanaTable,
  kanaTableColumns,
} from "@/lib/kana/kana";

const SCRIPT_LABELS: Record<KanaScript, string> = { hiragana: "Hiragana", katakana: "Katakana" };
const GROUPS: KanaGroup[] = ["base", "dakuten", "combo"];

const countFor = (script: KanaScript, group: KanaGroup | "all") =>
  KANA.filter((entry) => entry.script === script && (group === "all" || entry.group === group)).length;

// Page de référence des kana : hiragana ou katakana, filtrés par groupe
// (de base, voisés, combinés) et cherchables par romaji ou par kana. Pas
// d'ajout au deck : une carte déclencherait une traduction et des exemples
// générés par Claude, inutiles pour un simple son.
export default function KanaPage() {
  const [script, setScript] = useState<KanaScript>("hiragana");
  const [group, setGroup] = useState<KanaGroup | "all">("base");
  const [query, setQuery] = useState("");
  // Kana ouvert en grand (ordre des traits animé et tracé).
  const [opened, setOpened] = useState<KanaEntry | null>(null);

  const results = filterKana(KANA, script, group, query);
  // Un seul groupe sans recherche : disposition du tableau classique, alignée par voyelle.
  const asTable = group !== "all" && !query.trim();
  const cells = asTable ? kanaTable(results, group) : results;
  const mastery = useMastery("kana");
  const scriptOptions = (["hiragana", "katakana"] as const).map((candidate) => ({
    value: candidate,
    label: SCRIPT_LABELS[candidate],
  }));
  // Libellés courts : ils tiennent sur la même ligne que l'écriture.
  const groupOptions = [
    { value: "all" as const, label: "Tous", count: countFor(script, "all") },
    ...GROUPS.map((candidate) => ({
      value: candidate,
      label: KANA_GROUP_LABELS[candidate],
      count: countFor(script, candidate),
    })),
  ];

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="fade-in-up mb-3 flex items-center justify-between gap-3 sm:mb-6 md:flex-wrap md:items-end md:gap-4">
          <div>
            <p className="eyebrow mb-1 max-md:hidden">Référence</p>
            <h1 className="text-[var(--ink)] max-md:text-xl!">Hiragana et katakana</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)] max-md:hidden sm:mt-3">
              <span className="max-md:hidden">
                Les deux alphabets syllabiques du japonais, avec leur prononciation en romaji.{" "}
              </span>
              Commence par les hiragana de base, ce sont eux qu&apos;on lit le plus.
              <span className="max-md:hidden">
                {" "}
                Les guides des{" "}
                <Link href="/guides/apprendre-hiragana" className="link-button text-sm!">
                  hiragana
                </Link>{" "}
                et des{" "}
                <Link href="/guides/apprendre-katakana" className="link-button text-sm!">
                  katakana
                </Link>{" "}
                aident à les apprendre pas à pas.
              </span>
            </p>
          </div>
          <Link href="/exercices/kana" className="primary-button shrink-0 max-md:min-h-0! max-md:py-2! max-md:text-sm!">
            S&apos;exercer →
          </Link>
        </header>

        <section className="panel">
          {/* Une seule ligne : l'écriture (2 pastilles), le groupe (menu sur
              téléphone, pastilles sur ordinateur) et la recherche (ordinateur
              seulement : 46 kana se parcourent d'un coup d'œil). */}
          <div className="mb-3 flex flex-wrap items-center gap-2 max-md:flex-nowrap max-md:justify-between sm:mb-4 md:gap-3">
            <FilterChips options={scriptOptions} value={script} onChange={setScript} label="Écriture" />
            <div className="md:hidden">
              <CompactSelect options={groupOptions} value={group} onChange={setGroup} label="Groupe" />
            </div>
            <div className="max-md:hidden">
              <FilterChips options={groupOptions} value={group} onChange={setGroup} label="Groupe" />
            </div>
            <div className="min-w-56 flex-1 max-md:hidden">
              <SearchField
                value={query}
                onChange={setQuery}
                placeholder="Un son (ex. ka, shi) ou un kana"
                label="Rechercher un kana"
              />
            </div>
          </div>

          <p className="mb-4 text-sm text-[var(--muted)] max-md:hidden">{results.length} kana</p>

          <MasteryLegend items={mastery} />

          {results.length > 0 ? (
            <ScrollList
              items={cells}
              resetKey={`${script}|${group}|${query}`}
              label="kana"
              className={
                asTable
                  ? `mx-auto grid max-w-3xl gap-1.5 sm:gap-2.5 ${kanaTableColumns(group) === 3 ? "grid-cols-3" : "grid-cols-5"}`
                  : "grid grid-cols-5 gap-1.5 sm:gap-2.5 lg:grid-cols-8"
              }
              render={(entry, index) =>
                entry === null ? (
                  <span key={`vide-${index}`} aria-hidden="true" />
                ) : (
                  <button
                    type="button"
                    key={entry.kana}
                    onClick={() => setOpened(entry)}
                    title={masteryLabel(mastery[entry.kana]) ?? "Voir l'ordre des traits"}
                    aria-label={`${entry.kana} (${entry.romaji})\u00A0: voir l'ordre des traits`}
                    className={`token-card mb-0! flex cursor-pointer flex-col items-center gap-1 px-1! py-1.5! text-center sm:py-3! transition hover:border-[var(--accent)] ${masteryClass(mastery[entry.kana])}`}
                  >
                    <span className="text-2xl font-bold leading-tight sm:text-4xl text-[var(--ink)]" lang="ja">
                      {entry.kana}
                    </span>
                    <span className="text-sm font-semibold text-[var(--accent-dark)]">
                      {entry.romaji}
                      <MasteryNote stat={mastery[entry.kana]} />
                    </span>
                    <span
                      className="text-xs text-[var(--muted)] max-md:hidden"
                      lang="ja"
                      title={SCRIPT_LABELS[script === "hiragana" ? "katakana" : "hiragana"]}
                    >
                      {entry.counterpart}
                    </span>
                  </button>
                )
              }
            />
          ) : (
            <div className="empty-state min-h-48">
              <p className="font-medium text-[var(--ink)]">Aucun kana ne correspond.</p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                <button
                  type="button"
                  onClick={() => {
                    setGroup("all");
                    setQuery("");
                  }}
                  className="link-button text-sm!"
                >
                  Réinitialiser les filtres
                </button>
              </p>
            </div>
          )}
        </section>
      </div>
      <CharacterDialog
        character={opened?.kana ?? null}
        details={
          opened ? (
            <>
              <span className="font-semibold text-[var(--accent-dark)]">{opened.romaji}</span> ·{" "}
              {SCRIPT_LABELS[opened.script]} · <span lang="ja">{opened.counterpart}</span>
            </>
          ) : null
        }
        onClose={() => setOpened(null)}
      />
    </main>
  );
}
