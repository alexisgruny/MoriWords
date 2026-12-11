"use client";

import { useEffect, useRef, useState } from "react";

import { RecordLine } from "@/components/games/game-word";
import { ScoreHeadline } from "@/components/games/score-headline";
import { SignupInvite } from "@/components/signup-invite";
import { FilterChips } from "@/components/reference-toolbar";
import { useRecord } from "@/lib/games/records";
import { type Cell, type WordSearch, buildWordSearch, cellsBetween, findWord } from "@/lib/games/word-search";
import { GAME_WORDS, GAME_WORDS_N4 } from "@/lib/games/words";

const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
const keyOf = ([row, column]: Cell) => `${row}-${column}`;
// Heure lue au moment d'un geste (jamais pendant le rendu).
const currentTime = () => Date.now();

// Mots mêlés en hiragana : retrouver dans la grille les mots dont on lit le
// sens en français. On touche la première case du mot, puis la dernière.
// Record : le temps le plus court pour une grille complète.
export function WordSearchGame() {
  const { record, submit } = useRecord("mots-meles", true);
  const [level, setLevel] = useState<"N5" | "N4">("N5");
  const [search, setSearch] = useState<WordSearch | null>(null);
  const [found, setFound] = useState<string[]>([]);
  const [start, setStart] = useState<Cell | null>(null);
  const [message, setMessage] = useState("");
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(0);
  const [isRecord, setIsRecord] = useState(false);

  const isDone = search !== null && found.length === search.words.length;
  const donePanelRef = useRef<HTMLDivElement>(null);

  // Grille finie : le panneau de fin, sous la grille, sort de l'écran du
  // téléphone. On le fait venir pour que le joueur voie son temps.
  useEffect(() => {
    if (isDone) donePanelRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [isDone]);

  // Chronomètre, arrêté une fois la grille finie.
  useEffect(() => {
    if (!search || isDone) return;
    const timer = window.setInterval(() => setNow(currentTime()), 1000);
    return () => window.clearInterval(timer);
  }, [search, isDone]);

  function begin() {
    setSearch(buildWordSearch(level === "N4" ? GAME_WORDS_N4 : GAME_WORDS, Math.random));
    setFound([]);
    setStart(null);
    setMessage("");
    setIsRecord(false);
    const time = currentTime();
    setStartedAt(time);
    setNow(time);
  }

  if (!search) {
    return (
      <div className="panel flex flex-col items-start gap-3">
        <p className="text-[var(--ink)]">
          Des mots en hiragana se cachent dans la grille, en ligne, en colonne ou en diagonale. Lis leur sens en
          français, puis touche la première et la dernière case de chaque mot.
        </p>
        <FilterChips
          options={[
            { value: "N5" as const, label: "Mots N5" },
            { value: "N4" as const, label: "Mots N4" },
          ]}
          value={level}
          onChange={setLevel}
          label="Mots de la grille"
        />
        <RecordLine record={record} unit="secondes" />
        <button type="button" onClick={begin} className="primary-button">
          Commencer
        </button>
      </div>
    );
  }

  const seconds = Math.max(0, Math.round((now - startedAt) / 1000));
  // Case → couleur du mot trouvé qui la contient.
  const foundCells = new Set(
    search.words.filter((placed) => found.includes(placed.word.kana)).flatMap((placed) => placed.cells.map(keyOf)),
  );

  function tap(cell: Cell) {
    if (!search || isDone) return;
    if (!start) {
      setStart(cell);
      setMessage("");
      return;
    }
    const selection = cellsBetween(start, cell);
    setStart(null);
    const placed = selection ? findWord(search, selection) : null;
    if (!placed || found.includes(placed.word.kana)) {
      setMessage(selection ? "Pas de mot ici." : "Choisis deux cases sur une même ligne.");
      return;
    }
    const next = [...found, placed.word.kana];
    setFound(next);
    setMessage(
      `✓ ${placed.word.kana}${placed.word.written !== placed.word.kana ? ` (${placed.word.written})` : ""} : ${placed.word.fr}`,
    );
    if (next.length === search.words.length) {
      const end = currentTime();
      setNow(end);
      const time = Math.max(1, Math.round((end - startedAt) / 1000));
      // La toute première grille n'a pas de record à battre.
      const beaten = submit(time);
      setIsRecord(beaten && record !== null);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between text-sm text-[var(--muted)]">
        <span>
          {found.length} / {search.words.length} mots
        </span>
        <span className="mono" aria-label="Temps">
          ⏱ {formatTime(seconds)}
        </span>
      </div>

      <div
        className="grid touch-manipulation gap-1 self-center"
        style={{ gridTemplateColumns: `repeat(${search.size}, minmax(0, 1fr))`, width: "min(100%, 26rem)" }}
        role="grid"
        aria-label="Grille de mots mêlés"
      >
        {search.grid.flatMap((line, row) =>
          line.map((kana, column) => {
            const key = keyOf([row, column]);
            const isStart = start !== null && keyOf(start) === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => tap([row, column])}
                aria-label={`Ligne ${row + 1}, colonne ${column + 1} : ${kana}`}
                aria-pressed={isStart}
                className={`aspect-square rounded-md border text-lg font-semibold transition sm:text-xl ${
                  isStart
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                    : foundCells.has(key)
                      ? "border-[var(--success)] bg-[var(--success-soft)] text-[var(--success-dark)]"
                      : "border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--ink)]"
                }`}
                lang="ja"
              >
                {kana}
              </button>
            );
          }),
        )}
      </div>

      <p className="min-h-6 text-center text-sm text-[var(--ink)]" role="status">
        {message || (start ? "Touche maintenant la dernière case du mot." : "")}
      </p>

      {isDone ? (
        <div ref={donePanelRef} className="fade-in-up panel flex flex-col gap-2" role="status">
          <ScoreHeadline
            label="Grille terminée"
            value={formatTime(seconds)}
            unit="pour trouver tous les mots"
            isRecord={isRecord}
          />
          <RecordLine record={record} unit="secondes" />
          <button type="button" onClick={begin} className="primary-button self-start">
            Nouvelle grille
          </button>
          <SignupInvite
            place="mots-meles"
            reason="Crée un compte pour garder ton meilleur temps et tes succès sur tous tes appareils."
          />
        </div>
      ) : null}

      <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
        {search.words.map((placed) => {
          const isFound = found.includes(placed.word.kana);
          return (
            <li key={placed.word.kana} className={isFound ? "text-[var(--muted)]" : "text-[var(--ink)]"}>
              {isFound ? "✓ " : "• "}
              <span className={isFound ? "line-through" : undefined}>{placed.word.fr}</span>
              {isFound ? (
                <span className="ml-1 text-[var(--ink)]" lang="ja">
                  ({placed.word.kana})
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
