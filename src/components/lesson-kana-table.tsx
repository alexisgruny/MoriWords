"use client";

import { useState } from "react";

import { CharacterDialog } from "@/components/character-dialog";
import { KANA, KANA_GROUP_LABELS, type KanaEntry, type KanaGroup, kanaTable, kanaTableColumns } from "@/lib/kana/kana";

// Les kana d'une leçon, directement dans la leçon (plus besoin d'aller sur
// la page Kana pour les apprendre) : toucher un kana ouvre son ordre des
// traits animé et le tracé. range : la tranche de kana affichée (un écran de
// téléphone n'en montre qu'une partie).
export function LessonKanaTable({
  script,
  groups,
  range,
}: {
  script: "hiragana" | "katakana";
  groups: KanaGroup[];
  range?: [number, number];
}) {
  const [opened, setOpened] = useState<KanaEntry | null>(null);
  const all = groups.flatMap((group) => KANA.filter((entry) => entry.script === script && entry.group === group));
  const shown = new Set(range ? all.slice(range[0], range[1]) : all);

  return (
    <section className="panel" aria-label="Les kana de la leçon">
      {/* Pas de lien vers la page Kana : on quittait la leçon sans moyen simple d'y revenir. */}
      <h2 className="text-lg font-bold text-[var(--ink)]">Les kana de la leçon</h2>
      <p className="mt-1 text-sm text-[var(--muted)]">
        Touche un kana pour voir comment il s&apos;écrit, trait par trait.
      </p>

      {groups.map((group) => {
        const entries = KANA.filter((entry) => entry.script === script && entry.group === group && shown.has(entry));
        if (entries.length === 0) return null;
        return (
          <div key={group} className="mt-4">
            {groups.length > 1 ? <p className="eyebrow mb-2">{KANA_GROUP_LABELS[group]}</p> : null}
            <div className={`grid gap-1.5 ${kanaTableColumns(group) === 3 ? "grid-cols-3" : "grid-cols-5"}`}>
              {kanaTable(entries, group).map((entry, index) =>
                entry === null ? (
                  <span key={`vide-${index}`} aria-hidden="true" />
                ) : (
                  <button
                    key={entry.kana}
                    type="button"
                    onClick={() => setOpened(entry)}
                    aria-label={`${entry.kana} (${entry.romaji})\u00A0: voir l'ordre des traits`}
                    className="flex cursor-pointer flex-col items-center rounded-xl border border-[var(--line)] bg-[var(--paper)] py-2 transition hover:border-[var(--accent)]"
                  >
                    <span className="text-2xl font-bold leading-tight text-[var(--ink)]" lang="ja">
                      {entry.kana}
                    </span>
                    <span className="text-xs font-semibold text-[var(--accent-dark)]">{entry.romaji}</span>
                  </button>
                ),
              )}
            </div>
          </div>
        );
      })}

      <CharacterDialog
        character={opened?.kana ?? null}
        details={opened ? <span className="font-semibold text-[var(--accent-dark)]">{opened.romaji}</span> : null}
        onClose={() => setOpened(null)}
      />
    </section>
  );
}
