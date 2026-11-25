"use client";

import Link from "next/link";
import { useState } from "react";

import { authClient } from "@/lib/auth/auth-client";
import type { DeckSummary } from "@/types/shared";

// Dernier deck choisi, pour ne pas le redemander à chaque partie.
const STORAGE_KEY = "moriwords-words-deck";

function rememberedDeck(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function rememberDeck(deckId: string) {
  try {
    window.localStorage.setItem(STORAGE_KEY, deckId);
  } catch {
    // Stockage indisponible : on redemandera le deck la prochaine fois.
  }
}

type WordToAdd = { written: string; kana: string | null; fr: string };
type State = "idle" | "loading" | "choosing" | "added" | "error";

// Bouton « Ajouter ces mots à un deck » : en fin de jeu (les mots ratés), dans
// une leçon (son vocabulaire, ses kanji). Le sens et la lecture sont déjà
// connus : pas de traduction par Claude. Les mots déjà dans le deck sont
// laissés tels quels.
// label, newDeck : libellé du bouton et deck créé si l'élève n'en a aucun.
export function AddWordsToDeck({
  words,
  label,
  newDeck = { name: "Mots à revoir", description: "Les mots ratés dans les mini-jeux." },
}: {
  words: WordToAdd[];
  label?: string;
  newDeck?: { name: string; description: string };
}) {
  const { data: session } = authClient.useSession();
  const [state, setState] = useState<State>("idle");
  const [decks, setDecks] = useState<DeckSummary[]>([]);
  const [deckId, setDeckId] = useState("");
  const [added, setAdded] = useState(0);

  if (!session || words.length === 0) {
    return null;
  }

  const deckName = decks.find((deck) => deck.id === deckId)?.name ?? "";

  async function add(targetId: string, loaded: DeckSummary[]) {
    setState("loading");
    setDeckId(targetId);
    rememberDeck(targetId);
    const known = new Set(loaded.find((deck) => deck.id === targetId)?.cards.map((card) => card.lemma) ?? []);
    const missing = words.filter((word) => !known.has(word.written));
    try {
      if (missing.length > 0) {
        const response = await fetch(`/api/decks/${targetId}/cards/bulk`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cards: missing.map((word) => ({ lemma: word.written, reading: word.kana, meaning: word.fr })),
          }),
        });
        if (!response.ok) {
          setState("error");
          return;
        }
      }
      setAdded(missing.length);
      setState("added");
    } catch {
      setState("error");
    }
  }

  // Pas encore de deck : on en crée un et on y ajoute les mots.
  async function createAndAdd() {
    try {
      const response = await fetch("/api/decks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newDeck),
      });
      const data = (await response.json()) as { deck?: DeckSummary };
      if (!response.ok || !data.deck) {
        setState("error");
        return;
      }
      const created = { ...data.deck, cards: [] } as DeckSummary;
      setDecks([created]);
      await add(created.id, [created]);
    } catch {
      setState("error");
    }
  }

  async function open() {
    setState("loading");
    try {
      const response = await fetch("/api/decks?editable=1");
      const data = (await response.json()) as { decks?: DeckSummary[] };
      const loaded = response.ok ? (data.decks ?? []) : null;
      if (!loaded) {
        setState("error");
        return;
      }
      setDecks(loaded);
      if (loaded.length === 0) {
        await createAndAdd();
        return;
      }
      const remembered = rememberedDeck();
      const initial = loaded.find((deck) => deck.id === remembered)?.id ?? loaded[0].id;
      if (loaded.length === 1) {
        await add(initial, loaded);
      } else {
        setDeckId(initial);
        setState("choosing");
      }
    } catch {
      setState("error");
    }
  }

  const box = "flex flex-wrap items-center gap-2 text-sm text-[var(--ink)]";

  if (state === "choosing") {
    return (
      <div className={box}>
        <label className="flex items-center gap-2">
          <span>Ajouter dans</span>
          <select
            value={deckId}
            onChange={(event) => setDeckId(event.target.value)}
            className="min-h-10 rounded-lg border border-[var(--line-strong)] bg-[var(--paper)] px-2 text-[var(--ink)]"
          >
            {decks.map((deck) => (
              <option key={deck.id} value={deck.id}>
                {deck.name}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => void add(deckId, decks)} className="secondary-button text-sm!">
          Ajouter
        </button>
      </div>
    );
  }

  if (state === "added") {
    return (
      <p className={box} role="status">
        ✓{" "}
        {added === 0
          ? `Ces mots sont déjà dans le deck « ${deckName} ».`
          : `${added} mot${added > 1 ? "s" : ""} ajouté${added > 1 ? "s" : ""} au deck « ${deckName} ».`}
        <Link href={`/decks/${deckId}`} className="link-button text-sm!">
          Voir le deck
        </Link>
      </p>
    );
  }

  return (
    <div className={box}>
      <button
        type="button"
        onClick={() => void open()}
        disabled={state === "loading"}
        className="secondary-button text-sm!"
      >
        {state === "loading" ? "Ajout…" : (label ?? `＋ Ajouter ${words.length > 1 ? "ces mots" : "ce mot"} à un deck`)}
      </button>
      {state === "error" ? (
        <span className="text-[var(--accent-dark)]" role="alert">
          L&apos;ajout a échoué, réessaie.
        </span>
      ) : null}
    </div>
  );
}
