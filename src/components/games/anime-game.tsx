"use client";

import { useState, useSyncExternalStore } from "react";

import { RecordLine } from "@/components/games/game-word";
import { SpeakButton } from "@/components/speak-button";
import { ANIME_QUOTES } from "@/lib/games/anime-quotes";
import { ANIME_MAX_POINTS, ANIME_TITLES, animePoints } from "@/lib/games/anime";
import { useRecord } from "@/lib/games/records";
import { shuffle } from "@/lib/shuffle";

const ROUNDS = 10;
const MAX_SCORE = ROUNDS * ANIME_MAX_POINTS;

// Une devinette : un texte japonais (titre ou réplique) dont la réponse est
// le titre français de l'anime.
type Riddle = {
  ja: string;
  kana: string;
  romaji: string;
  answer: string;
  meaning: string;
  speaker?: string;
  parts: Array<{ ja: string; fr: string }>;
};

type Round = { riddle: Riddle; choices: string[] };

type AnimeGameMode = "titres" | "repliques";

const RIDDLES: Record<AnimeGameMode, Riddle[]> = {
  titres: ANIME_TITLES.map((anime) => ({ ...anime, answer: anime.fr, meaning: anime.literal })),
  repliques: ANIME_QUOTES.map((quote) => ({ ...quote, answer: quote.anime, meaning: quote.fr })),
};

const TEXTS: Record<AnimeGameMode, { intro: string; item: string; next: string; meaningHint: string }> = {
  titres: {
    intro: "titres d'animes tels qu'on les écrit au Japon\u00A0: retrouve le titre français.",
    item: "Titre",
    next: "Titre suivant →",
    meaningHint: "le sens mot à mot",
  },
  repliques: {
    intro: "répliques cultes en japonais\u00A0: retrouve de quel anime elles viennent.",
    item: "Réplique",
    next: "Réplique suivante →",
    meaningHint: "la traduction",
  },
};

// Animes du mode, dans l'ordre alphabétique (liste à cocher).
const ANIMES: Record<AnimeGameMode, string[]> = {
  titres: [...new Set(RIDDLES.titres.map((riddle) => riddle.answer))].sort((a, b) => a.localeCompare(b, "fr")),
  repliques: [...new Set(RIDDLES.repliques.map((riddle) => riddle.answer))].sort((a, b) => a.localeCompare(b, "fr")),
};
// Assez d'animes connus pour que les 4 choix en viennent tous.
const MIN_ANIMES = 4;

// Animes décochés : on ne les connaît pas, inutile de deviner (gardés sur cet appareil).
const excludedKey = (mode: AnimeGameMode) => `moriwords-animes-exclus-${mode}`;

const EXCLUDED_EVENT = "moriwords-animes-exclus";
// Copie en mémoire, si le stockage du navigateur est bloqué.
const memoryExcluded = new Map<AnimeGameMode, string>();

function readExcludedRaw(mode: AnimeGameMode): string {
  try {
    return window.localStorage.getItem(excludedKey(mode)) ?? memoryExcluded.get(mode) ?? "[]";
  } catch {
    return memoryExcluded.get(mode) ?? "[]";
  }
}

function writeExcluded(mode: AnimeGameMode, excluded: Set<string>) {
  const raw = JSON.stringify([...excluded]);
  memoryExcluded.set(mode, raw);
  try {
    window.localStorage.setItem(excludedKey(mode), raw);
  } catch {
    // Stockage indisponible : le choix vaut pour cette visite.
  }
  window.dispatchEvent(new Event(EXCLUDED_EVENT));
}

function subscribeExcluded(onChange: () => void) {
  window.addEventListener(EXCLUDED_EVENT, onChange);
  return () => window.removeEventListener(EXCLUDED_EVENT, onChange);
}

function parseExcluded(mode: AnimeGameMode, raw: string): Set<string> {
  try {
    const saved: unknown = JSON.parse(raw);
    return new Set(Array.isArray(saved) ? saved.filter((title): title is string => ANIMES[mode].includes(title)) : []);
  } catch {
    return new Set();
  }
}

function newGame(mode: AnimeGameMode, excluded: Set<string>): Round[] {
  // Une seule devinette par anime dans une partie, pour varier.
  const seen = new Set<string>();
  const riddles = shuffle(RIDDLES[mode]).filter((riddle) => {
    if (excluded.has(riddle.answer) || seen.has(riddle.answer)) return false;
    seen.add(riddle.answer);
    return true;
  });
  // Les mauvais choix viennent d'abord des animes connus, sinon on devine au hasard.
  const known = ANIME_TITLES.filter((title) => !excluded.has(title.fr));
  return riddles.slice(0, ROUNDS).map((riddle) => {
    const pool = known.filter((other) => other.fr !== riddle.answer);
    const others = shuffle(pool.length >= 3 ? pool : ANIME_TITLES.filter((other) => other.fr !== riddle.answer)).slice(
      0,
      3,
    );
    return { riddle, choices: shuffle([riddle.answer, ...others.map((other) => other.fr)]) };
  });
}

// Quel anime ? / Répliques cultes : un titre ou une réplique en japonais, à
// rattacher à son anime parmi quatre titres français. Chaque indice (lecture,
// puis sens) coûte un point.
export function AnimeGame({ mode = "titres" }: { mode?: AnimeGameMode }) {
  const texts = TEXTS[mode];
  const [rounds, setRounds] = useState<Round[] | null>(null);
  const [position, setPosition] = useState(0);
  const [hints, setHints] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isRecord, setIsRecord] = useState(false);
  const { record, submit } = useRecord(mode === "titres" ? "anime" : "repliques");
  // Rien côté serveur : le choix n'apparaît qu'une fois dans le navigateur.
  const excludedRaw = useSyncExternalStore(
    subscribeExcluded,
    () => readExcludedRaw(mode),
    () => "[]",
  );
  const excluded = parseExcluded(mode, excludedRaw);
  // Partie personnalisée : moins d'animes, donc pas de record (il ne serait pas comparable).
  const isCustom = excluded.size > 0;
  const selectedCount = ANIMES[mode].length - excluded.size;

  function toggleAnime(title: string) {
    const next = new Set(excluded);
    if (next.has(title)) next.delete(title);
    else next.add(title);
    saveExcluded(next);
  }

  function saveExcluded(next: Set<string>) {
    writeExcluded(mode, next);
  }

  function start() {
    setRounds(newGame(mode, excluded));
    setPosition(0);
    setHints(0);
    setChosen(null);
    setScore(0);
    setIsRecord(false);
  }

  if (!rounds) {
    return (
      <div className="panel flex flex-col items-start gap-3">
        <p className="text-[var(--ink)]">
          {ROUNDS} {texts.intro} 3 points sans indice, un de moins par indice (la lecture, puis {texts.meaningHint}).
        </p>
        <RecordLine record={record} unit={`/ ${MAX_SCORE}`} />
        <details className="w-full rounded-xl border border-[var(--line)] p-3">
          <summary className="cursor-pointer text-sm font-semibold text-[var(--ink)]">
            Choisir mes animes ({selectedCount} / {ANIMES[mode].length})
          </summary>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Décoche ceux que tu ne connais pas : ils ne seront ni à deviner ni proposés comme réponse.
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Animes de la partie">
            {ANIMES[mode].map((title) => {
              const isOn = !excluded.has(title);
              return (
                <button
                  key={title}
                  type="button"
                  onClick={() => toggleAnime(title)}
                  aria-pressed={isOn}
                  className={`chip ${isOn ? "border-[var(--accent)]! bg-[var(--accent-soft)]!" : "opacity-60"}`}
                >
                  {isOn ? "✓ " : ""}
                  {title}
                </button>
              );
            })}
          </div>
          <div className="mt-2 flex gap-3">
            <button type="button" onClick={() => saveExcluded(new Set())} className="link-button text-sm!">
              Tout cocher
            </button>
            <button type="button" onClick={() => saveExcluded(new Set(ANIMES[mode]))} className="link-button text-sm!">
              Tout décocher
            </button>
          </div>
        </details>
        {isCustom ? (
          <p className="text-sm text-[var(--muted)]">Partie personnalisée : elle ne compte pas pour le record.</p>
        ) : null}
        <button type="button" onClick={start} disabled={selectedCount < MIN_ANIMES} className="primary-button">
          Commencer
        </button>
        {selectedCount < MIN_ANIMES ? (
          <p className="text-sm text-[var(--accent-dark)]">Garde au moins {MIN_ANIMES} animes pour jouer.</p>
        ) : null}
      </div>
    );
  }

  const maxScore = rounds.length * ANIME_MAX_POINTS;

  if (position >= rounds.length) {
    return (
      <div className="fade-in-up panel flex flex-col items-start gap-3" role="status">
        <p className="text-xl font-bold text-[var(--ink)]">
          {score} / {maxScore} points.{isRecord ? " Nouveau record 🎉" : ""}
        </p>
        {isCustom ? null : <RecordLine record={record} unit={`/ ${MAX_SCORE}`} />}
        <button type="button" onClick={start} className="primary-button">
          Rejouer
        </button>
      </div>
    );
  }

  const { riddle, choices } = rounds[position];
  const isAnswered = chosen !== null;
  const isRight = chosen === riddle.answer;
  // Répliques : un troisième indice, le personnage qui parle.
  const maxHints = riddle.speaker ? 3 : 2;

  function choose(choice: string) {
    if (isAnswered) {
      return;
    }
    setChosen(choice);
    setScore(score + animePoints(hints, choice === riddle.answer));
  }

  function next() {
    const nextPosition = position + 1;
    if (nextPosition >= rounds!.length && !isCustom) {
      setIsRecord(submit(score));
    }
    setChosen(null);
    setHints(0);
    setPosition(nextPosition);
  }

  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      <p className="text-sm text-[var(--muted)]">
        {texts.item} {position + 1} / {rounds.length} · Score&nbsp;: {score}
      </p>
      <div className="panel text-center">
        {/* Texte long (plus de 12 signes) : plus petit sur téléphone, pour tenir sur un écran. */}
        <p
          className={`text-3xl leading-snug font-bold text-[var(--ink)] ${riddle.ja.length > 12 ? "max-md:text-[1.35rem]" : "max-md:text-[1.7rem]"}`}
          lang="ja"
        >
          {riddle.ja}
        </p>
        {hints >= 1 || isAnswered ? (
          <p className="fade-in-up mt-2 text-[var(--ink)]">
            <span lang="ja">{riddle.kana}</span> <span className="text-sm text-[var(--muted)]">({riddle.romaji})</span>
          </p>
        ) : null}
        {hints >= 2 || isAnswered ? (
          <p className="fade-in-up mt-1 text-sm text-[var(--muted)]">« {riddle.meaning} »</p>
        ) : null}
        {hints >= 3 && !isAnswered && riddle.speaker ? (
          <p className="fade-in-up mt-1 text-sm text-[var(--muted)]">Dit par {riddle.speaker}.</p>
        ) : null}
        {!isAnswered && hints < maxHints ? (
          <button type="button" onClick={() => setHints(hints + 1)} className="link-button mt-2 text-sm!">
            {hints === 0
              ? "Indice\u00A0: la lecture (−1 point)"
              : hints === 1
                ? `Indice\u00A0: ${texts.meaningHint} (−1 point)`
                : "Dernier indice : le personnage (−1 point)"}
          </button>
        ) : null}
      </div>

      {isAnswered ? (
        <div className="fade-in-up flex flex-col gap-2.5 sm:gap-3" role="status">
          <div className="flex items-center gap-2">
            <p className="font-bold text-[var(--ink)]">
              {isRight
                ? `Bravo\u202F! +${animePoints(hints, true)}`
                : `Non\u00A0: c'était ${riddle.answer}${/[!?.]$/.test(riddle.answer) ? "" : "."}`}
            </p>
            <SpeakButton text={riddle.kana} label="Écouter" size="sm" />
          </div>
          {riddle.speaker ? <p className="-mt-2 text-sm text-[var(--muted)]">Dit par {riddle.speaker}.</p> : null}
          <ul className="flex flex-col gap-1 rounded-xl border border-[var(--line)] p-2.5 text-sm sm:p-3">
            {riddle.parts.map((part) => (
              <li key={part.ja}>
                <span className="font-semibold text-[var(--ink)]" lang="ja">
                  {part.ja}
                </span>{" "}
                <span className="text-[var(--muted)]">: {part.fr}</span>
              </li>
            ))}
          </ul>
          <button type="button" onClick={next} className="primary-button self-end">
            {position + 1 >= rounds.length ? "Voir le score" : texts.next}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {choices.map((choice) => (
            <button
              key={choice}
              type="button"
              onClick={() => choose(choice)}
              className="min-h-12 cursor-pointer rounded-xl border border-[var(--line-strong)] bg-[var(--paper)] px-3 text-[var(--ink)] hover:border-[var(--ink)]"
            >
              {choice}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
