"use client";

import { useEffect, useRef, useState } from "react";

import { useIsPhone } from "@/components/paged-list";
import { WritingCanvas } from "@/components/writing-canvas";
import { isStudyKanji } from "@/lib/japanese/script";
import { isWritingSuccess, type WritingResult } from "@/lib/writing/writing";

// Kanji d'un mot : les caractères à dessiner ; les kana restent écrits. 々 et 〇
// n'ont pas de tracé (public/strokes) : écrits comme des kana.
export function hasKanjiToWrite(word: string): boolean {
  return [...word].some(isStudyKanji);
}

export type WordWritingResult = { success: boolean; mistakes: number; assisted: boolean };

// Écrire un mot en kanji, un kanji après l'autre (révision des decks). Le mot
// s'affiche avec ses kana, les kanji à venir en cases vides. Réussi si chaque
// kanji l'est (au plus une erreur, sans le modèle). À monter avec key={carte}.
export function WriteWord({ word, onDone }: { word: string; onDone: (result: WordWritingResult) => void }) {
  const isPhone = useIsPhone();
  const characters = [...word];
  const kanjiPositions = characters.flatMap((character, index) => (isStudyKanji(character) ? [index] : []));
  const [results, setResults] = useState<WritingResult[]>([]);
  const current = kanjiPositions[results.length];
  const rootRef = useRef<HTMLDivElement>(null);

  // Téléphone : l'en-tête de la page poussait la case et ses aides sous l'écran.
  // La carte (data-write-card) est amenée en haut, consigne comprise.
  useEffect(() => {
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    const root = rootRef.current;
    if (!root || root.getBoundingClientRect().bottom <= window.innerHeight) return;
    (root.closest("[data-write-card]") ?? root).scrollIntoView({ block: "start", behavior: "smooth" });
  }, []);

  function handleComplete(result: WritingResult) {
    const next = [...results, result];
    setResults(next);
    if (next.length === kanjiPositions.length) {
      onDone({
        success: next.every(isWritingSuccess),
        mistakes: next.reduce((sum, entry) => sum + entry.mistakes, 0),
        assisted: next.some((entry) => entry.assisted),
      });
    }
  }

  return (
    <div ref={rootRef} className="mt-3 flex flex-col items-center gap-2">
      <p className="text-3xl font-bold tracking-wide text-[var(--ink)]" lang="ja" aria-label="Mot à écrire">
        {characters.map((character, index) => {
          const position = kanjiPositions.indexOf(index);
          if (position < 0 || position < results.length) return <span key={index}>{character}</span>;
          return (
            <span
              key={index}
              className={`mx-0.5 inline-block h-[1.1em] w-[1.1em] rounded-md border-2 align-middle ${
                index === current
                  ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                  : "border-dashed border-[var(--line-strong)]"
              }`}
              aria-hidden="true"
            />
          );
        })}
      </p>
      {current !== undefined ? (
        <>
          {kanjiPositions.length > 1 ? (
            <p className="text-xs text-[var(--muted)]">
              Kanji {results.length + 1} sur {kanjiPositions.length}
            </p>
          ) : null}
          <WritingCanvas
            key={`${current}-${characters[current]}`}
            character={characters[current]}
            size={isPhone ? 186 : 240}
            onComplete={handleComplete}
          />
        </>
      ) : null}
    </div>
  );
}
