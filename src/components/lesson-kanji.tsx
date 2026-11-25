"use client";

import Link from "next/link";
import { type ReactNode, useState } from "react";

import { AddKanjiToDeck } from "@/components/add-kanji-to-deck";
import { CharacterDialog } from "@/components/character-dialog";
import { KanjiMarkPanel } from "@/components/mastery";
import { kanjiPageHref } from "@/lib/kanji/kanji-page-path";
import { readingsToSpeak } from "@/lib/speech";

type KanjiWord = { word: string; reading: string | null; meaning: string };
type LessonKanjiEntry = {
  kanji: string;
  meaning: string;
  onReadings: string[];
  kunReadings: string[];
  level?: string;
  words?: KanjiWord[];
};

// Lectures lisibles : sans le tiret (préfixe/suffixe) ni le point (okurigana)
// du dictionnaire (-あ.がり → あがり), sans doublon.
const readingsOf = (entry: LessonKanjiEntry) => [
  ...new Set([...entry.kunReadings, ...entry.onReadings].map((reading) => reading.replace(/[.-]/g, ""))),
];

// Kanji à apprendre dans une leçon : une carte par kanji, et au toucher la
// fenêtre habituelle (ordre des traits animé, puis tracé à la main).
// part : « 1/3 » quand les kanji sont répartis sur plusieurs écrans.
// addAll : bouton pour ajouter tous les kanji de la leçon à un deck.
export function LessonKanji({ kanji, part, addAll }: { kanji: LessonKanjiEntry[]; part?: string; addAll?: ReactNode }) {
  const [opened, setOpened] = useState<LessonKanjiEntry | null>(null);

  return (
    <section className="panel" aria-label="Les kanji de la leçon">
      <h2 className="text-lg font-bold text-[var(--ink)]">
        Les kanji de la leçon
        {part ? <span className="ml-1 text-sm font-normal text-[var(--muted)]">({part})</span> : null}
      </h2>
      <p className="mt-1 text-sm text-[var(--muted)]">
        Touche un kanji pour voir l&apos;ordre des traits, puis entraîne-toi à le tracer.
      </p>
      <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {kanji.map((entry) => (
          <li key={entry.kanji}>
            <button
              type="button"
              onClick={() => setOpened(entry)}
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-[var(--line)] px-3 py-2 text-left transition hover:border-[var(--ink)]"
            >
              <span className="text-4xl font-semibold text-[var(--ink)]" lang="ja">
                {entry.kanji}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-sm font-semibold text-[var(--ink)]">{entry.meaning}</span>
                <span className="truncate text-xs text-[var(--muted)]" lang="ja">
                  {readingsOf(entry).slice(0, 3).join("・")}
                </span>
                {/* Un mot d'exemple ; masqué sur téléphone, où l'écran doit tenir sans défiler. */}
                {entry.words?.[0] ? (
                  <span className="hidden truncate text-xs text-[var(--ink)] sm:block">
                    <span lang="ja">{entry.words[0].word}</span> · {entry.words[0].meaning}
                  </span>
                ) : null}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {addAll ? <div className="mt-3">{addAll}</div> : null}

      <CharacterDialog
        character={opened?.kanji ?? null}
        speech={opened ? readingsToSpeak([...opened.kunReadings, ...opened.onReadings]) : undefined}
        details={
          opened ? (
            <>
              <span className="font-semibold text-[var(--ink)]">{opened.meaning}</span>
              <span className="block text-sm text-[var(--muted)]" lang="ja">
                {readingsOf(opened).join("・")}
              </span>
              {opened.words && opened.words.length > 0 ? (
                <ul className="mt-2 flex flex-col gap-0.5 text-sm" aria-label="Mots avec ce kanji">
                  {opened.words.map((word) => (
                    <li key={word.word} className="text-[var(--ink)]">
                      <span className="font-semibold" lang="ja">
                        {word.word}
                      </span>
                      {word.reading && word.reading !== word.word ? (
                        <span className="text-[var(--muted)]" lang="ja">
                          {" "}
                          ({word.reading})
                        </span>
                      ) : null}{" "}
                      · {word.meaning}
                    </li>
                  ))}
                </ul>
              ) : null}
              {kanjiPageHref(opened) ? (
                <Link href={kanjiPageHref(opened) ?? ""} className="link-button mt-2 block text-sm!">
                  Fiche complète&nbsp;: mots et exemples →
                </Link>
              ) : null}
              <span className="mt-2 flex flex-wrap items-center gap-2">
                <KanjiMarkPanel key={`marque-${opened.kanji}`} kanji={opened.kanji} />
                <AddKanjiToDeck key={opened.kanji} kanji={opened.kanji} inline />
              </span>
            </>
          ) : null
        }
        onClose={() => setOpened(null)}
      />
    </section>
  );
}
