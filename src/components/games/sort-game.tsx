"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { AddWordsToDeck } from "@/components/add-words-to-deck";
import { ScoreHeadline } from "@/components/games/score-headline";
import { SignupInvite } from "@/components/signup-invite";
import { authClient } from "@/lib/auth/auth-client";
// Type seul : le module (Prisma) reste côté serveur.
import type { Leaderboard } from "@/lib/games/leaderboard";
import { useRecord } from "@/lib/games/records";
import {
  BOARD_SIZE,
  type Board,
  GAME_SECONDS,
  LIVES,
  SORT_LEVELS,
  type SortPool,
  type SortWord,
  type Tile,
  isIntruder,
  isTrio,
  levelIndexFor,
  multiplierFor,
  pointsFor,
  refill,
  removeTiles,
  shareSortText,
  shuffleBoard,
  wordFaces,
} from "@/lib/games/sort-game";

type Flash = { ok: boolean; text: string };

const emptyBoard = (): Board => Array.from({ length: BOARD_SIZE }, () => null);
const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
const formatScore = (score: number) => score.toLocaleString("fr-FR");

// Le grand tri : regrouper kanji, kana et sens d'un même mot, jeter les
// intrus. 5 minutes, 3 vies ; les bonnes réponses d'affilée multiplient les
// points et les mots montent du N5 au N1. Classement pour les comptes connectés.
export function SortGame({ pool }: { pool: SortPool }) {
  const { data: session } = authClient.useSession();
  const { record, submit } = useRecord("tri");
  const [phase, setPhase] = useState<"intro" | "play" | "over">("intro");
  const [board, setBoard] = useState<Board>(emptyBoard);
  const [selected, setSelected] = useState<number[]>([]);
  const [lives, setLives] = useState(LIVES);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [successes, setSuccesses] = useState(0);
  const [endAt, setEndAt] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(GAME_SECONDS);
  const [flash, setFlash] = useState<Flash | null>(null);
  const [isRecord, setIsRecord] = useState(false);
  const [copied, setCopied] = useState(false);
  const [leaderboard, setLeaderboard] = useState<Leaderboard | null>(null);
  // Mots sur lesquels on s'est trompé, à revoir en fin de partie.
  const [mistakes, setMistakes] = useState<SortWord[]>([]);
  // Tour de jeu : tout le plateau réapparaît à chaque bonne réponse (animer
  // les seules nouvelles tuiles trahissait le mot à former).
  const [round, setRound] = useState(0);
  const nextId = useRef(0);
  const newId = () => ++nextId.current;
  const levelIndex = levelIndexFor(successes);

  // Classement affiché dès l'accueil du jeu.
  useEffect(() => {
    void loadLeaderboard();
  }, []);

  async function loadLeaderboard() {
    const response = await fetch("/api/classement?jeu=tri").catch(() => null);
    if (response?.ok) setLeaderboard((await response.json()) as Leaderboard);
  }

  // Minuteur en horodatage : juste même si l'onglet a été mis de côté.
  useEffect(() => {
    if (phase !== "play") return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) void finish(score);
    }, 250);
    return () => window.clearInterval(timer);
    // finish lit l'état courant : ne relancer qu'au changement de partie ou de score.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, endAt, score]);

  function start() {
    nextId.current = 0;
    setBoard(refill(emptyBoard(), pool, 0, Math.random, newId));
    setSelected([]);
    setLives(LIVES);
    setScore(0);
    setStreak(0);
    setSuccesses(0);
    setFlash(null);
    setIsRecord(false);
    setMistakes([]);
    setCopied(false);
    setEndAt(Date.now() + GAME_SECONDS * 1000);
    setSecondsLeft(GAME_SECONDS);
    setPhase("play");
  }

  async function finish(finalScore: number) {
    if (phase !== "play") return;
    setPhase("over");
    setSelected([]);
    // Une partie à 0 point n'est pas un record, même la toute première.
    const isBetter = submit(finalScore);
    setIsRecord(isBetter && finalScore > 0);
    if (session && finalScore > 0) {
      const response = await fetch("/api/classement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jeu: "tri", score: finalScore }),
      }).catch(() => null);
      if (response?.ok) {
        setLeaderboard((await response.json()) as Leaderboard);
        return;
      }
    }
    void loadLeaderboard();
  }

  function succeed(ids: number[]) {
    const trio = ids.length === 3;
    const nextStreak = streak + 1;
    const points = pointsFor(levelIndex, nextStreak, trio);
    // Seuls les trios font monter de niveau.
    const nextSuccesses = successes + (trio ? 1 : 0);
    setScore(score + points);
    setStreak(nextStreak);
    setSuccesses(nextSuccesses);
    // Trio trouvé : un plateau tout neuf (garder les intrus laissait deviner
    // le nouveau mot). Intrus jeté : remplacé, puis le plateau est remélangé.
    const kept = trio ? emptyBoard() : removeTiles(board, ids);
    setBoard(shuffleBoard(refill(kept, pool, levelIndexFor(nextSuccesses), Math.random, newId), Math.random));
    setRound((value) => value + 1);
    setSelected([]);
    setFlash({
      ok: true,
      text: `+${formatScore(points)}${multiplierFor(nextStreak) > 1 ? ` (x${multiplierFor(nextStreak)})` : ""}`,
    });
  }

  async function share() {
    const text = shareSortText(score, levelIndex, successes);
    try {
      if (navigator.share) {
        await navigator.share({ text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Partage annulé ou presse-papier refusé : rien à faire.
    }
  }

  function fail(text: string, words: string[]) {
    const missed = words.map((word) => wordFaces(word, pool)).filter((word): word is SortWord => word !== null);
    setMistakes((previous) => [
      ...previous,
      ...missed.filter((word) => !previous.some((known) => known.written === word.written)),
    ]);
    const left = lives - 1;
    setLives(left);
    setStreak(0);
    setSelected([]);
    setFlash({ ok: false, text });
    if (left === 0) void finish(score);
  }

  function tap(tile: Tile) {
    if (phase !== "play") return;
    if (selected.includes(tile.id)) {
      setSelected(selected.filter((id) => id !== tile.id));
      return;
    }
    const next = [...selected, tile.id];
    if (next.length < 3) {
      setSelected(next);
      return;
    }
    const tiles = board.filter((candidate): candidate is Tile => candidate !== null && next.includes(candidate.id));
    if (isTrio(tiles)) succeed(next);
    else fail("Ces trois tuiles ne vont pas ensemble.", [...new Set(tiles.map((candidate) => candidate.word))]);
  }

  function trash() {
    const tile = board.find((candidate) => candidate?.id === selected[0]);
    if (phase !== "play" || selected.length !== 1 || !tile) return;
    if (isIntruder(tile, board)) {
      succeed([tile.id]);
      return;
    }
    const word = wordFaces(tile.word, pool);
    fail(word ? `Pas un intrus : ${word.written} = ${word.kana} = ${word.fr}` : "Ce n'était pas un intrus.", [
      tile.word,
    ]);
  }

  if (phase === "intro") {
    return (
      <div className="flex flex-col gap-4">
        <div className="panel flex flex-col items-start gap-3">
          <ul className="flex flex-col gap-1.5 text-[var(--ink)]">
            <li>
              Un seul mot complet se cache sur le plateau&nbsp;: touche ses 3 tuiles (学生, がくせい, étudiant). Le
              plateau change ensuite entièrement.
            </li>
            <li>Les autres tuiles sont des intrus. Jeter un intrus à la poubelle 🗑️ rapporte un peu de points.</li>
            <li>Enchaîne les bonnes réponses pour multiplier tes points. Les mots montent du N5 au N1.</li>
            <li>5 minutes et 3 vies&nbsp;: une erreur coûte une vie.</li>
          </ul>
          <p className="text-sm text-[var(--muted)]">
            Record&nbsp;: {record === null ? "pas encore de partie" : `${formatScore(record)} points`}
          </p>
          <button type="button" onClick={start} className="primary-button">
            Jouer
          </button>
        </div>
        <LeaderboardPanel leaderboard={leaderboard} isLoggedIn={Boolean(session)} />
      </div>
    );
  }

  if (phase === "over") {
    return (
      <div className="flex flex-col gap-4">
        <div className="fade-in-up panel flex flex-col gap-2" role="status">
          <ScoreHeadline
            label={lives === 0 ? "Plus de vies" : "Temps écoulé"}
            value={formatScore(score)}
            unit="points"
            isRecord={isRecord}
          />
          <p className="text-sm text-[var(--muted)]">
            Niveau atteint&nbsp;: {SORT_LEVELS[levelIndex]} · {successes} mot{successes > 1 ? "s" : ""} trouvé
            {successes > 1 ? "s" : ""}
            {leaderboard?.me ? ` · ${leaderboard.me.rank === 1 ? "1er" : `${leaderboard.me.rank}e`} du classement` : ""}
          </p>
          {mistakes.length > 0 ? (
            <div>
              <p className="text-sm font-semibold text-[var(--ink)]">À revoir&nbsp;:</p>
              <ul className="mt-1 grid gap-1 text-sm sm:grid-cols-2">
                {mistakes.slice(0, 10).map((word) => (
                  <li key={word.written} className="text-[var(--ink)]">
                    <span lang="ja">{word.written}</span>{" "}
                    <span className="text-[var(--muted)]" lang="ja">
                      ({word.kana})
                    </span>
                    &nbsp;: {word.fr}
                  </li>
                ))}
              </ul>
              <div className="mt-2">
                <AddWordsToDeck words={mistakes.slice(0, 10)} />
              </div>
            </div>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={start} className="primary-button">
              Rejouer
            </button>
            {score > 0 ? (
              <button type="button" onClick={() => void share()} className="secondary-button">
                {copied ? "Copié ✓" : "Partager mon score"}
              </button>
            ) : null}
          </div>
          <SignupInvite
            place="tri"
            reason="Crée un compte pour entrer dans le classement de la semaine et garder tes records."
          />
        </div>
        <LeaderboardPanel leaderboard={leaderboard} isLoggedIn={Boolean(session)} />
      </div>
    );
  }

  const multiplier = multiplierFor(streak);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2 text-sm">
        <span
          className={`font-bold tabular-nums ${secondsLeft <= 30 ? "text-[var(--accent-dark)]" : "text-[var(--ink)]"}`}
        >
          ⏱ {formatTime(secondsLeft)}
        </span>
        <span aria-label={`${lives} vie${lives > 1 ? "s" : ""}`}>
          {"❤️".repeat(lives)}
          {"🤍".repeat(LIVES - lives)}
        </span>
        <span className="font-semibold tabular-nums text-[var(--ink)]">{formatScore(score)}</span>
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-bold ${multiplier > 1 ? "bg-[var(--accent)] text-white" : "bg-[var(--tint)] text-[var(--muted)]"}`}
        >
          x{multiplier}
        </span>
        <span className="text-xs font-semibold text-[var(--muted)]">{SORT_LEVELS[levelIndex]}</span>
      </div>
      <p
        className={`min-h-5 text-center text-sm font-semibold ${flash?.ok ? "text-[var(--success-dark)]" : "text-[var(--accent-dark)]"}`}
        role="status"
      >
        {flash?.text ?? ""}
      </p>
      <div key={round} className="fade-in-up grid grid-cols-2 gap-2 sm:grid-cols-4">
        {board.map((tile, index) =>
          tile ? (
            <button
              key={tile.id}
              type="button"
              onClick={() => tap(tile)}
              aria-pressed={selected.includes(tile.id)}
              lang={tile.kind === "fr" ? "fr" : "ja"}
              className={`flex min-h-16 cursor-pointer items-center justify-center rounded-xl border-2 px-2 py-2 text-center transition ${
                tile.kind === "fr" ? "text-sm font-semibold" : "text-xl font-bold"
              } ${
                selected.includes(tile.id)
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]"
                  : "border-[var(--line-strong)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--ink)]"
              }`}
            >
              {tile.text}
            </button>
          ) : (
            <div
              key={`vide-${index}`}
              className="min-h-16 rounded-xl border-2 border-dashed border-[var(--line)]"
              aria-hidden="true"
            />
          ),
        )}
      </div>
      <button
        type="button"
        onClick={trash}
        disabled={selected.length !== 1}
        className="secondary-button disabled:opacity-40"
      >
        🗑️ Poubelle (une tuile seule)
      </button>
      <p className="text-center text-xs text-[var(--muted)]">
        3 tuiles d&apos;un même mot ensemble · les intrus à la poubelle
      </p>
    </div>
  );
}

function LeaderboardPanel({ leaderboard: both, isLoggedIn }: { leaderboard: Leaderboard | null; isLoggedIn: boolean }) {
  // La semaine d'abord : le classement général se fige vite en haut.
  const [period, setPeriod] = useState<"week" | "all">("week");
  const leaderboard = both === null ? null : period === "week" ? both.week : both;
  return (
    <section className="panel" aria-labelledby="classement-titre">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="classement-titre" className="text-lg font-bold text-[var(--ink)]">
          🏆 Classement
        </h2>
        <div className="flex gap-1 text-sm" role="tablist" aria-label="Période du classement">
          {(
            [
              ["week", "Cette semaine"],
              ["all", "Tous les temps"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={period === value}
              onClick={() => setPeriod(value)}
              className={`rounded-full px-3 py-1 font-semibold ${period === value ? "bg-[var(--accent)] text-white" : "text-[var(--muted)] hover:text-[var(--ink)]"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {period === "week" ? <p className="mt-1 text-xs text-[var(--muted)]">Repart de zéro chaque lundi.</p> : null}
      {leaderboard === null ? (
        <p className="mt-2 text-sm text-[var(--muted)]">Chargement…</p>
      ) : leaderboard.top.length === 0 ? (
        <p className="mt-2 text-sm text-[var(--muted)]">Personne encore&nbsp;: la première place est à prendre.</p>
      ) : (
        <ol className="mt-2 flex flex-col gap-1">
          {leaderboard.top.map((row) => (
            <li
              key={row.rank}
              className={`flex items-center justify-between rounded-lg px-2 py-1 text-sm ${row.isMe ? "bg-[var(--accent-soft)] font-semibold" : ""}`}
            >
              <span className="text-[var(--ink)]">
                {row.rank === 1 ? "🥇" : row.rank === 2 ? "🥈" : row.rank === 3 ? "🥉" : `${row.rank}.`} {row.name}
                {row.isMe ? " (toi)" : ""}
              </span>
              <span className="tabular-nums text-[var(--ink)]">{formatScore(row.score)}</span>
            </li>
          ))}
        </ol>
      )}
      {leaderboard?.me && !leaderboard.top.some((row) => row.isMe) ? (
        <p className="mt-2 text-sm text-[var(--muted)]">
          Toi&nbsp;: {leaderboard.me.rank}e avec {formatScore(leaderboard.me.score)} points.
        </p>
      ) : null}
      {isLoggedIn ? null : (
        <p className="mt-2 text-sm text-[var(--muted)]">
          <Link href="/inscription?suivant=%2Fjeux%2Ftri" className="link-button text-sm!">
            Crée un compte
          </Link>{" "}
          pour entrer dans le classement.
        </p>
      )}
    </section>
  );
}
