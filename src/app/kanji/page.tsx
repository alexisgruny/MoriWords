"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { z } from "zod";

import { ConfirmDialog } from "@/components/confirm-dialog";
import { LoadError } from "@/components/load-error";
import {
  KanjiMarkButtons,
  MasteryLegend,
  MasteryNote,
  masteryClass,
  masteryLabel,
  useKanjiMastery,
} from "@/components/mastery";
import { NoResults, ReferenceToolbar } from "@/components/reference-toolbar";
import { ScrollList } from "@/components/paged-list";
import { useToast } from "@/components/toast-provider";
import { CharacterDialog } from "@/components/character-dialog";
import { SignupInvite } from "@/components/signup-invite";
import { authClient } from "@/lib/auth/auth-client";
import { KANJI_DECK_KEY, rememberDeck, rememberedDeck } from "@/lib/decks/remembered-deck";
import { MAX_CARDS_PER_BULK_ADD } from "@/lib/security/input-limits";
import { readingsToSpeak } from "@/lib/speech";
import { filterKanji, JLPT_KANJI, kanjiCardFields, type KanjiEntry } from "@/lib/kanji/kanji";
import { GRAMMAR_LEVELS, type GrammarLevel } from "@/lib/grammar/points";
import { jlptBadgeClass } from "@/lib/jlpt-badge";
import { ApiError, apiJson, errorMessageOf, logLoadError } from "@/shared/api/client";
import { createdDeckResponseSchema, deckListResponseSchema } from "@/shared/api/decks";
import type { DeckSummary } from "@/types/shared";
import { kanjiPageHref } from "@/lib/kanji/kanji-page-path";

const counts = Object.fromEntries(
  GRAMMAR_LEVELS.map((level) => [level, JLPT_KANJI.filter((entry) => entry.level === level).length]),
) as Record<GrammarLevel, number>;

// Combien de kanji afficher avant d'exiger un clic sur "Charger plus" : le
// dataset est bien plus gros que grammaire/conjugaison (~2200 kanji, surtout
// concentrés en N1), donc tout rendre d'un coup alourdirait la page.
const PAGE_SIZE = 60;

// Le deck choisi reste le même d'une visite à l'autre (partagé avec le bouton
// d'ajout des exercices). Créé au premier ajout pour qui n'en a pas.
const NEW_DECK = { name: "Mes kanji", description: "Les kanji ajoutés depuis la page Kanji." };
const ADD_FAILED = "L'ajout au deck a échoué.";
// Ce que lit la page dans GET /api/decks/[deckId]/cards : les mots du deck.
const deckLemmasResponseSchema = z.looseObject({ cards: z.array(z.looseObject({ lemma: z.string() })) });

// Page de référence de kanji : classés par niveau JLPT, avec filtre par
// niveau, recherche libre (kanji, lecture ou sens), pagination locale et un
// ajout direct au deck (même route que la page Analyser : POST .../cards,
// lemme = le kanji lui-même). L'exercice d'écriture associé vit sur sa
// propre sous-page (/exercices/kanji).
export default function KanjiPage() {
  const { showToast } = useToast();
  const { data: session } = authClient.useSession();

  const [level, setLevel] = useState<GrammarLevel | "all">("N5");
  const [query, setQuery] = useState("");
  // Kanji ouvert en grand (ordre des traits animé et tracé).
  const [opened, setOpened] = useState<KanjiEntry | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [decks, setDecks] = useState<DeckSummary[]>([]);
  const [decksError, setDecksError] = useState<string | null>(null);
  const [selectedDeckId, setSelectedDeckId] = useState("");
  const [existingLemmas, setExistingLemmas] = useState<Set<string>>(new Set());
  const [addingKanji, setAddingKanji] = useState<string | null>(null);
  const [confirmingBulk, setConfirmingBulk] = useState(false);
  const [isAddingBulk, setIsAddingBulk] = useState(false);

  // Revient à la première page dès que le filtre change, sans passer par un
  // effet (juste une comparaison pendant le rendu, motif recommandé par React
  // pour réinitialiser un état dérivé d'une prop/valeur qui change).
  const [previousFilterKey, setPreviousFilterKey] = useState(`${level}|${query}`);
  const filterKey = `${level}|${query}`;
  if (filterKey !== previousFilterKey) {
    setPreviousFilterKey(filterKey);
    setVisibleCount(PAGE_SIZE);
  }

  // Decks du sélecteur « Ajouter dans ». Un 401 est le cas normal d'un
  // visiteur sans compte (page publique) : pas d'erreur à afficher.
  async function loadDecks() {
    try {
      const { decks: loaded } = await apiJson("/api/decks?editable=1", undefined, deckListResponseSchema, {
        errorMessage: "Impossible de charger tes decks.",
      });
      setDecks(loaded);
      setDecksError(null);
      const remembered = rememberedDeck(KANJI_DECK_KEY);
      setSelectedDeckId(
        (current) => current || loaded.find((deck) => deck.id === remembered)?.id || loaded[0]?.id || "",
      );
    } catch (requestError) {
      if (requestError instanceof ApiError && requestError.status === 401) return;
      logLoadError("Chargement des decks (page Kanji)", requestError);
      setDecksError(errorMessageOf(requestError, "Impossible de charger tes decks."));
    }
  }

  useEffect(() => {
    async function loadInitialDecks() {
      await loadDecks();
    }

    void loadInitialDecks();
  }, []);

  // Sait quels kanji sont déjà dans le deck choisi, pour afficher "déjà dans
  // ce deck" plutôt que de laisser croire qu'un nouvel ajout est possible.
  useEffect(() => {
    if (!selectedDeckId) {
      return;
    }

    let cancelled = false;

    // Secondaire : sans cette liste, un kanji déjà présent semble juste « pas
    // encore ajouté » ; échec en console seulement.
    async function loadExistingLemmas() {
      try {
        const data = await apiJson(`/api/decks/${selectedDeckId}/cards`, undefined, deckLemmasResponseSchema);
        if (!cancelled) setExistingLemmas(new Set(data.cards.map((card) => card.lemma)));
      } catch (requestError) {
        logLoadError("Kanji déjà dans le deck", requestError);
      }
    }

    void loadExistingLemmas();

    return () => {
      cancelled = true;
    };
  }, [selectedDeckId]);

  // Le deck de destination ; créé sur place si l'élève n'en a pas encore, pour
  // ne pas l'envoyer sur une autre page au milieu de sa liste.
  async function ensureDeck(): Promise<string> {
    if (selectedDeckId) {
      return selectedDeckId;
    }

    const { deck } = await apiJson("/api/decks", { method: "POST" }, createdDeckResponseSchema, {
      json: NEW_DECK,
      errorMessage: ADD_FAILED,
    });
    setDecks([{ ...deck, cards: [] }]);
    return deck.id;
  }

  function changeDeck(deckId: string) {
    setSelectedDeckId(deckId);
    rememberDeck(KANJI_DECK_KEY, deckId);
  }

  async function handleAddToDeck(entry: KanjiEntry) {
    const kanji = entry.kanji;
    setAddingKanji(kanji);

    try {
      const deckId = await ensureDeck();
      await apiJson(`/api/decks/${deckId}/cards/bulk`, { method: "POST" }, z.unknown(), {
        json: { cards: [kanjiCardFields(entry)] },
        errorMessage: ADD_FAILED,
      });

      // Une fois l'ajout fait : le rechargement des cartes du deck le verra.
      changeDeck(deckId);
      setExistingLemmas((current) => new Set(current).add(kanji));
      showToast(`« ${kanji}\u00A0» ajouté au deck.`);
    } catch (requestError) {
      showToast(errorMessageOf(requestError, ADD_FAILED), "error");
    } finally {
      setAddingKanji(null);
    }
  }

  const results = filterKanji(JLPT_KANJI, level, query);
  const { items: mastery, signedIn, setMark } = useKanjiMastery();
  const visibleResults = results.slice(0, visibleCount);
  const changeMark = (kanji: string, mark: "known" | "unknown" | null) => void setMark(kanji, mark);
  // Toute la liste affichée, par paquets : un niveau N1 compte 1 200 kanji.
  const notInDeck = results.filter((entry) => !existingLemmas.has(entry.kanji));
  const nextBatch = notInDeck.slice(0, MAX_CARDS_PER_BULK_ADD);
  const deckName = decks.find((deck) => deck.id === selectedDeckId)?.name ?? NEW_DECK.name;

  async function handleAddAll() {
    setConfirmingBulk(false);
    setIsAddingBulk(true);

    try {
      const deckId = await ensureDeck();
      await apiJson(`/api/decks/${deckId}/cards/bulk`, { method: "POST" }, z.unknown(), {
        json: { cards: nextBatch.map(kanjiCardFields) },
        errorMessage: ADD_FAILED,
      });

      changeDeck(deckId);
      setExistingLemmas((current) => new Set([...current, ...nextBatch.map((entry) => entry.kanji)]));
      showToast(`${nextBatch.length} kanji ajouté${nextBatch.length > 1 ? "s" : ""} au deck.`);
    } catch (requestError) {
      showToast(errorMessageOf(requestError, ADD_FAILED), "error");
    } finally {
      setIsAddingBulk(false);
    }
  }

  const deckControl = session ? (
    <div className="flex flex-wrap items-center gap-2">
      {decksError ? (
        <LoadError message={decksError} onRetry={() => void loadDecks()} />
      ) : decks.length > 0 ? (
        <label className="flex items-center gap-2 text-sm text-[var(--muted)]">
          Ajouter dans
          <select
            value={selectedDeckId}
            onChange={(event) => changeDeck(event.target.value)}
            aria-label="Deck de destination"
            className="min-h-9 max-w-[11rem] cursor-pointer rounded-lg border border-[var(--line-strong)] bg-[var(--paper)] px-3 py-1.5 text-sm text-[var(--ink)]"
          >
            {decks.map((deck) => (
              <option key={deck.id} value={deck.id}>
                {deck.name}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <p className="text-sm text-[var(--muted)]">
          Tes ajouts iront dans un nouveau deck «&nbsp;{NEW_DECK.name}&nbsp;».
        </p>
      )}
      {nextBatch.length > 1 ? (
        <button
          type="button"
          onClick={() => setConfirmingBulk(true)}
          disabled={isAddingBulk}
          className="chip px-3! py-1! text-xs!"
        >
          {isAddingBulk ? "Ajout..." : `＋ Ajouter ces ${nextBatch.length} kanji`}
        </button>
      ) : null}
    </div>
  ) : (
    <SignupInvite compact place="kanji-liste" reason="Garder ces kanji dans un deck ?" />
  );

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="fade-in-up mb-3 flex items-center justify-between gap-3 sm:mb-6 md:flex-wrap md:items-end md:gap-4">
          <div>
            <p className="eyebrow mb-1 max-md:hidden">Référence</p>
            <h1 className="text-[var(--ink)] max-md:text-xl!">Kanji par niveau JLPT</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)] max-md:hidden sm:mt-3">
              Les kanji à connaître de N5 à N1, avec leurs lectures on&apos;yomi et kun&apos;yomi et leur sens. Choisis
              un niveau ou cherche un kanji, une lecture ou un sens. Le{" "}
              <Link href="/guides/apprendre-les-kanji" className="link-button text-sm!">
                guide des kanji
              </Link>{" "}
              donne une méthode pour les retenir.
            </p>
            {/* Listes complètes par niveau (pages statiques, lues par Google). */}
            <p className="mt-1 text-sm text-[var(--muted)] max-md:hidden">
              Listes par niveau&nbsp;:{" "}
              {["N5", "N4", "N3", "N2", "N1"].map((candidate, index) => (
                <span key={candidate}>
                  {index > 0 ? " · " : ""}
                  <Link href={`/kanji/niveau/${candidate.toLowerCase()}`} className="link-button text-sm!">
                    {candidate}
                  </Link>
                </span>
              ))}
            </p>
          </div>
          <Link
            href="/exercices/kanji"
            className="primary-button shrink-0 max-md:min-h-0! max-md:py-2! max-md:text-sm!"
          >
            S&apos;exercer →
          </Link>
        </header>

        <section className="panel">
          <ReferenceToolbar
            level={level}
            onLevelChange={setLevel}
            counts={counts}
            total={JLPT_KANJI.length}
            query={query}
            onQueryChange={setQuery}
            placeholder="Kanji, lecture ou sens (ex. 食)"
            searchLabel="Rechercher un kanji"
            searchLang="ja"
            extra={deckControl}
          />

          <p className="mb-4 text-sm text-[var(--muted)] max-md:hidden">{results.length} kanji</p>
          <MasteryLegend items={mastery} />

          {visibleResults.length > 0 ? (
            <>
              {/* Téléphone : des tuiles dans une carte qui défile ; le détail s'ouvre
                au toucher. Ordinateur : fiches détaillées. Choix en CSS, dès le
                rendu serveur. */}
              <div className="md:hidden">
                <ScrollList
                  items={results}
                  resetKey={`${level}|${query}`}
                  label="kanji"
                  className="grid grid-cols-3 gap-2"
                  render={(entry) => (
                    <div key={entry.kanji} className="relative min-w-0">
                      <button
                        type="button"
                        onClick={() => setOpened(entry)}
                        title={masteryLabel(mastery[entry.kanji])}
                        className={`token-card mb-0! flex w-full min-w-0 cursor-pointer flex-col items-center gap-0.5 px-1! py-2! ${masteryClass(mastery[entry.kanji])}`}
                      >
                        <span className="text-3xl font-bold text-[var(--ink)]" lang="ja">
                          {entry.kanji}
                        </span>
                        <span className="w-full truncate text-center text-xs text-[var(--muted)]">{entry.meaning}</span>
                      </button>
                      {/* Ajout en un geste, sans ouvrir la fenêtre du kanji. */}
                      {session ? (
                        existingLemmas.has(entry.kanji) ? (
                          <span
                            className="absolute top-1 right-1.5 text-xs font-semibold text-[var(--success-dark)]"
                            aria-label="Dans ce deck"
                            title="Dans ce deck"
                          >
                            ✓
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => void handleAddToDeck(entry)}
                            disabled={addingKanji === entry.kanji}
                            aria-label={`Ajouter ${entry.kanji} au deck`}
                            className="absolute top-0 right-0 grid h-9 w-9 cursor-pointer place-items-center text-lg font-semibold text-[var(--accent-dark)] disabled:opacity-40"
                          >
                            ＋
                          </button>
                        )
                      ) : null}
                    </div>
                  )}
                />
              </div>
              <div className="max-md:hidden">
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {visibleResults.map((entry) => {
                    const isAdded = existingLemmas.has(entry.kanji);

                    return (
                      <div
                        key={entry.kanji}
                        title={masteryLabel(mastery[entry.kanji])}
                        className={`token-card mb-0! flex gap-4 ${masteryClass(mastery[entry.kanji])}`}
                      >
                        <MasteryNote stat={mastery[entry.kanji]} />
                        <button
                          type="button"
                          onClick={() => setOpened(entry)}
                          aria-label={`${entry.kanji}\u00A0: voir l'ordre des traits`}
                          title="Voir l'ordre des traits"
                          className="grid h-20 w-20 shrink-0 cursor-pointer place-items-center rounded-xl border border-[var(--line)] bg-[var(--tint)] text-5xl font-bold text-[var(--ink)] transition hover:border-[var(--accent)]"
                          lang="ja"
                        >
                          {entry.kanji}
                        </button>

                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-semibold leading-snug text-[var(--ink)]">{entry.meaning}</p>
                            <span className={`shrink-0 ${jlptBadgeClass(entry.level)}`}>{entry.level}</span>
                          </div>
                          {entry.onReadings.length > 0 ? (
                            <p className="mt-1.5 text-sm text-[var(--muted)]" lang="ja">
                              <span className="mr-1 text-xs font-semibold text-[var(--muted)]">On</span>
                              {entry.onReadings.join("・")}
                            </p>
                          ) : null}
                          {entry.kunReadings.length > 0 ? (
                            <p className="mt-0.5 text-sm text-[var(--muted)]" lang="ja">
                              <span className="mr-1 text-xs font-semibold text-[var(--muted)]">Kun</span>
                              {entry.kunReadings.join("・")}
                            </p>
                          ) : null}

                          <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                            <span className="mono text-xs text-[var(--muted)]">
                              {entry.strokeCount} trait{entry.strokeCount > 1 ? "s" : ""}
                              {kanjiPageHref(entry) ? (
                                <>
                                  {" · "}
                                  <Link href={kanjiPageHref(entry) ?? ""} className="link-button text-xs!">
                                    Fiche
                                  </Link>
                                </>
                              ) : null}
                            </span>
                            {session ? (
                              isAdded ? (
                                <span className="text-xs font-semibold text-[var(--success-dark)]">✓ Dans ce deck</span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => void handleAddToDeck(entry)}
                                  disabled={addingKanji === entry.kanji}
                                  className="chip px-3! py-1! text-xs!"
                                >
                                  {addingKanji === entry.kanji ? "Ajout..." : "+ Ajouter"}
                                </button>
                              )
                            ) : null}
                          </div>
                          {signedIn ? (
                            <div className="mt-1.5 flex justify-end">
                              <KanjiMarkButtons
                                kanji={entry.kanji}
                                stat={mastery[entry.kanji]}
                                onChange={changeMark}
                                compact
                              />
                            </div>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {results.length > visibleResults.length ? (
                  <div className="mt-6 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((current) => current + PAGE_SIZE)}
                      className="secondary-button"
                    >
                      Charger plus ({results.length - visibleResults.length} restant
                      {results.length - visibleResults.length > 1 ? "s" : ""})
                    </button>
                  </div>
                ) : null}
              </div>
            </>
          ) : (
            <NoResults
              title="Aucun kanji ne correspond."
              onReset={() => {
                setLevel("all");
                setQuery("");
              }}
            />
          )}
        </section>
      </div>
      <CharacterDialog
        character={opened?.kanji ?? null}
        speech={opened ? readingsToSpeak([...opened.kunReadings, ...opened.onReadings]) : undefined}
        details={
          opened ? (
            <>
              <span className="font-semibold text-[var(--ink)]">{opened.meaning}</span>
              <span className="mt-1 block" lang="ja">
                {[...opened.onReadings, ...opened.kunReadings].join("・")}
              </span>
              <span className="block">
                {opened.level} · {opened.strokeCount} trait{opened.strokeCount > 1 ? "s" : ""}
              </span>
              {kanjiPageHref(opened) ? (
                <Link href={kanjiPageHref(opened) ?? ""} className="link-button mt-2 block text-sm!">
                  Fiche complète&nbsp;: mots et exemples →
                </Link>
              ) : null}
              {signedIn ? (
                <span className="mt-2 block">
                  <KanjiMarkButtons kanji={opened.kanji} stat={mastery[opened.kanji]} onChange={changeMark} />
                </span>
              ) : null}
              {session ? (
                existingLemmas.has(opened.kanji) ? (
                  <span className="mt-2 block text-xs font-semibold text-[var(--success-dark)]">✓ Dans ce deck</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleAddToDeck(opened)}
                    disabled={addingKanji === opened.kanji}
                    className="chip mt-2 px-3! py-1! text-xs!"
                  >
                    {addingKanji === opened.kanji ? "Ajout..." : "+ Ajouter au deck"}
                  </button>
                )
              ) : null}
            </>
          ) : null
        }
        onClose={() => setOpened(null)}
      />
      <ConfirmDialog
        open={confirmingBulk}
        title={`Ajouter ${nextBatch.length} kanji au deck «\u00A0${deckName}\u00A0» ?`}
        description="Ils entreront en révision au rythme de ton quota de nouveaux mots. Ceux déjà dans le deck ne bougent pas."
        confirmLabel="Ajouter"
        onConfirm={() => void handleAddAll()}
        onCancel={() => setConfirmingBulk(false)}
      />
    </main>
  );
}
