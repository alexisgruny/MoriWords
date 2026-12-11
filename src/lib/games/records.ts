"use client";

import { useCallback, useSyncExternalStore } from "react";

import { celebrate, reportAchievement } from "@/lib/achievements/achievement-store";
import { shuffle } from "@/lib/shuffle";
import { GAME_WORDS, type GameWord } from "@/lib/games/words";

export type GameId =
  "memory" | "chrono" | "particules" | "shiritori" | "mots-croises" | "mots-meles" | "anime" | "repliques" | "tri";

// Records gardés dans le navigateur : les jeux marchent sans compte et un
// record perdu n'est pas grave. Tout accès au stockage peut échouer
// (navigation privée, stockage bloqué), d'où les try/catch.
const STORAGE_KEY = "moriwords-jeux-records";

const CHANGE_EVENT = "moriwords-jeux-records";

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function parse(raw: string | null): Partial<Record<GameId, number>> {
  try {
    const parsed: unknown = JSON.parse(raw ?? "{}");
    return parsed && typeof parsed === "object" ? (parsed as Partial<Record<GameId, number>>) : {};
  } catch {
    return {};
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

// Tous les records, pour la synchronisation avec le compte (ProgressSync).
export const RECORDS_CHANGE_EVENT = CHANGE_EVENT;

export function readAllRecords(): Record<string, number> {
  const all = parse(readRaw());
  return Object.fromEntries(
    Object.entries(all).filter((entry): entry is [string, number] => typeof entry[1] === "number"),
  );
}

export function writeAllRecords(records: Record<string, number>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Stockage indisponible : la copie du compte reste la référence.
  }
}

// lowerIsBetter : pour le memory, moins de coups = meilleur.
export function useRecord(game: GameId, lowerIsBetter = false) {
  // Rien côté serveur : le record n'apparaît qu'une fois dans le navigateur.
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  const stored = parse(raw)[game];
  const record = typeof stored === "number" ? stored : null;

  // Renvoie true si le score bat le record (relu dans le stockage : fonction
  // stable, utilisable dans les effets).
  const submit = useCallback(
    (score: number): boolean => {
      const all = parse(readRaw());
      const previous = all[game] ?? null;
      const isBetter = previous === null || (lowerIsBetter ? score < previous : score > previous);
      // Un vrai record bat un score précédent (pas la toute première partie).
      // Les mots croisés comptent les grilles finies : pas de record à battre.
      const beatsRecord = isBetter && previous !== null && game !== "mots-croises";
      reportAchievement({ type: "game-finished", game, record: beatsRecord });
      if (beatsRecord) {
        celebrate();
      }
      if (!isBetter) {
        return false;
      }
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...all, [game]: score }));
        window.dispatchEvent(new Event(CHANGE_EVENT));
      } catch {
        // Stockage indisponible : le record ne vaut que pour cette partie.
      }
      return true;
    },
    [game, lowerIsBetter],
  );

  return { record, submit };
}

// pool : les mots N5 du jeu, ou ceux des decks de l'utilisateur (« Mes mots »).
export function pickWords(count: number, exclude: GameWord[] = [], pool: GameWord[] = GAME_WORDS): GameWord[] {
  return shuffle(pool.filter((word) => !exclude.includes(word))).slice(0, count);
}

// Sens proposés pour un mot : le bon et trois autres au hasard (pris dans la
// même liste, complétée par les mots N5 si elle est trop courte).
export function meaningChoices(word: GameWord, pool: GameWord[] = GAME_WORDS): string[] {
  const candidates = pool.filter((other) => other.fr !== word.fr);
  const source =
    candidates.length >= 3 ? candidates : [...candidates, ...GAME_WORDS.filter((other) => other.fr !== word.fr)];
  const others = [...new Set(shuffle(source).map((other) => other.fr))].slice(0, 3);
  return shuffle([word.fr, ...others]);
}
