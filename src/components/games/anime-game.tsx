"use client";

import { useState } from "react";

import { RecordLine } from "@/components/games/game-word";
import { SpeakButton } from "@/components/speak-button";
import { ANIME_MAX_POINTS, ANIME_TITLES, animePoints, type AnimeTitle } from "@/lib/games/anime";
import { useRecord } from "@/lib/games/records";
import { shuffle } from "@/lib/shuffle";

const ROUNDS = 10;
const MAX_SCORE = ROUNDS * ANIME_MAX_POINTS;

type Round = { anime: AnimeTitle; choices: string[] };

function newGame(): Round[] {
  return shuffle(ANIME_TITLES)
    .slice(0, ROUNDS)
    .map((anime) => {
      const others = shuffle(ANIME_TITLES.filter((other) => other.fr !== anime.fr)).slice(0, 3);
      return { anime, choices: shuffle([anime.fr, ...others.map((other) => other.fr)]) };
    });
}

// Quel anime ? : le titre japonais, à retrouver parmi quatre titres français.
// Chaque indice (lecture, puis sens mot à mot) coûte un point.
export function AnimeGame() {
  const [rounds, setRounds] = useState<Round[] | null>(null);
  const [position, setPosition] = useState(0);
  const [hints, setHints] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isRecord, setIsRecord] = useState(false);
  const { record, submit } = useRecord("anime");

  function start() {
    setRounds(newGame());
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
          {ROUNDS} titres d&apos;animes tels qu&apos;on les écrit au Japon : retrouve le titre français. 3 points sans indice, un
          de moins par indice (la lecture, puis le sens mot à mot).
        </p>
        <RecordLine record={record} unit={`/ ${MAX_SCORE}`} />
        <button type="button" onClick={start} className="primary-button">
          Commencer
        </button>
      </div>
    );
  }

  if (position >= rounds.length) {
    return (
      <div className="fade-in-up panel flex flex-col items-start gap-3" role="status">
        <p className="text-xl font-bold text-[var(--ink)]">
          {score} / {MAX_SCORE} points.{isRecord ? " Nouveau record 🎉" : ""}
        </p>
        <RecordLine record={record} unit={`/ ${MAX_SCORE}`} />
        <button type="button" onClick={start} className="primary-button">
          Rejouer
        </button>
      </div>
    );
  }

  const { anime, choices } = rounds[position];
  const isAnswered = chosen !== null;
  const isRight = chosen === anime.fr;

  function choose(choice: string) {
    if (isAnswered) {
      return;
    }
    setChosen(choice);
    setScore(score + animePoints(hints, choice === anime.fr));
  }

  function next() {
    const nextPosition = position + 1;
    if (nextPosition >= ROUNDS) {
      setIsRecord(submit(score));
    }
    setChosen(null);
    setHints(0);
    setPosition(nextPosition);
  }

  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      <p className="text-sm text-[var(--muted)]">
        Titre {position + 1} / {ROUNDS} · Score : {score}
      </p>
      <div className="panel text-center">
        <p className="text-3xl leading-snug font-bold text-[var(--ink)] max-md:text-[1.7rem]" lang="ja">
          {anime.ja}
        </p>
        {hints >= 1 || isAnswered ? (
          <p className="fade-in-up mt-2 text-[var(--ink)]">
            <span lang="ja">{anime.kana}</span> <span className="text-sm text-[var(--muted)]">({anime.romaji})</span>
          </p>
        ) : null}
        {hints >= 2 || isAnswered ? <p className="fade-in-up mt-1 text-sm text-[var(--muted)]">« {anime.literal} »</p> : null}
        {!isAnswered && hints < 2 ? (
          <button type="button" onClick={() => setHints(hints + 1)} className="link-button mt-2 text-sm!">
            {hints === 0 ? "Indice : la lecture (−1 point)" : "Indice : le sens (−1 point)"}
          </button>
        ) : null}
      </div>

      {isAnswered ? (
        <div className="fade-in-up flex flex-col gap-3" role="status">
          <div className="flex items-center gap-2">
            <p className="font-bold text-[var(--ink)]">
              {isRight
                ? `Bravo ! +${animePoints(hints, true)}`
                : `Non : c'était ${anime.fr}${/[!?.]$/.test(anime.fr) ? "" : "."}`}
            </p>
            <SpeakButton text={anime.kana} label="Écouter le titre" size="sm" />
          </div>
          <ul className="flex flex-col gap-1 rounded-xl border border-[var(--line)] p-3 text-sm">
            {anime.parts.map((part) => (
              <li key={part.ja}>
                <span className="font-semibold text-[var(--ink)]" lang="ja">
                  {part.ja}
                </span>{" "}
                <span className="text-[var(--muted)]">: {part.fr}</span>
              </li>
            ))}
          </ul>
          <button type="button" onClick={next} className="primary-button self-end">
            {position + 1 >= ROUNDS ? "Voir le score" : "Titre suivant →"}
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
