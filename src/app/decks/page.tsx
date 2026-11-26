"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { z } from "zod";

import { PagedList, ScreenPager } from "@/components/paged-list";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { ProgressBar } from "@/components/progress-bar";
import { DailyChallengeCard } from "@/components/daily-challenge-card";
import { DailySentenceCard } from "@/components/daily-sentence-card";
import { JlptProgressPanel } from "@/components/jlpt-progress-panel";
import { TodayPanel } from "@/components/today-panel";
import { useToast } from "@/components/toast-provider";
import { runTranslateMissing } from "@/lib/decks/translate-missing-client";
import { LoadError } from "@/components/load-error";
import { ApiError, apiJson, errorMessageOf, logLoadError } from "@/shared/api/client";
import { createdDeckResponseSchema, deckListResponseSchema } from "@/shared/api/decks";
import type { DeckSummary } from "@/types/shared";

// Une carte est due si elle n'a jamais été révisée, ou si sa date
// d'échéance est passée (même logique que la page de détail d'un deck).
function isCardDue(dueAt?: string | null): boolean {
  return !dueAt || new Date(dueAt).getTime() <= Date.now();
}

// Messages de la création : celui de la route s'il existe (via errorMessage,
// repli « Impossible de créer le deck »), message propre si la réponse est
// hors schéma.
function createDeckErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return error.kind === "invalid-response" ? "Réponse inattendue lors de la création du deck" : error.message;
  }
  return "Une erreur est survenue pendant la création du deck.";
}

// Page qui liste tous les decks de l'utilisateur et permet d'en créer un nouveau.
export default function DecksPage() {
  const { showToast } = useToast();
  const [decks, setDecks] = useState<DeckSummary[]>([]);
  const [deckName, setDeckName] = useState("Mon deck japonais");
  const [error, setError] = useState<string | null>(null);
  const [isCreatingDeck, setIsCreatingDeck] = useState(false);
  const [deckPendingDeletion, setDeckPendingDeletion] = useState<DeckSummary | null>(null);
  // Sans cet état, "Aucun deck pour le moment" s'affichait une fraction de
  // seconde avant l'arrivée de la vraie liste.
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [translateProgress, setTranslateProgress] = useState<{ done: number; total: number } | null>(null);

  // Va chercher la liste de tous les decks sur le serveur.
  async function fetchDecks() {
    try {
      const { decks: nextDecks } = await apiJson("/api/decks", undefined, deckListResponseSchema, {
        errorMessage: "Impossible de charger tes decks.",
      });
      setDecks(nextDecks);
      setLoadError(null);
    } catch (requestError) {
      logLoadError("Chargement des decks", requestError);
      setLoadError(errorMessageOf(requestError, "Impossible de charger tes decks."));
    } finally {
      setIsLoading(false);
    }
  }

  function retryLoad() {
    setIsLoading(true);
    void fetchDecks();
  }

  // Charge la liste des decks dès l'affichage de la page.
  useEffect(() => {
    async function loadInitialDecks() {
      await fetchDecks();
    }

    void loadInitialDecks();
  }, []);

  // Crée un nouveau deck avec le nom saisi et l'ajoute à la liste affichée.
  async function handleCreateDeck(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = deckName.trim();

    if (!trimmedName) {
      setError("Le nom du deck est requis.");
      return;
    }

    setIsCreatingDeck(true);

    try {
      const { deck: nextDeck } = await apiJson("/api/decks", { method: "POST" }, createdDeckResponseSchema, {
        json: { name: trimmedName },
        errorMessage: "Impossible de créer le deck",
      });
      setDecks((current) => [nextDeck, ...current.filter((deck) => deck.id !== nextDeck.id)]);
      setError(null);
      showToast(`Deck «\u00A0${nextDeck.name}\u00A0» créé.`);
    } catch (requestError) {
      setError(createDeckErrorMessage(requestError));
    } finally {
      setIsCreatingDeck(false);
    }
  }

  // Supprime un deck (et ses cartes) après confirmation, puis rafraîchit la liste.
  async function handleDeleteDeck(deckId: string) {
    try {
      // Corps de la réponse non utilisé (il ne l'était pas avant).
      await apiJson(`/api/decks/${deckId}`, { method: "DELETE" }, z.unknown(), {
        errorMessage: "La suppression du deck a échoué.",
      });
      setDecks((current) => current.filter((deck) => deck.id !== deckId));
      showToast("Deck supprimé.");
    } catch (requestError) {
      showToast(requestError instanceof Error ? requestError.message : "La suppression du deck a échoué.", "error");
    }
  }

  // Mots sans sens dans les decks modifiables (les officiels ont déjà un sens).
  const missingMeaningCount = decks
    .filter((deck) => !deck.officialId)
    .reduce((sum, deck) => sum + deck.cards.filter((card) => !card.meaning).length, 0);

  // Traduit d'un coup les mots sans sens de tous les decks, par petits lots.
  async function handleTranslateAllMissing() {
    const total = missingMeaningCount;
    setTranslateProgress({ done: 0, total });

    try {
      const { translated, failed } = await runTranslateMissing("/api/decks/translate-missing", (done) =>
        setTranslateProgress({ done, total }),
      );

      if (translated > 0) {
        showToast(`${translated} mot(s) traduit(s).`);
      }

      if (failed > 0) {
        showToast(`${failed} mot(s) n'ont pas pu être traduits.`, "error");
      }
    } catch {
      showToast("La traduction des mots a échoué.", "error");
    } finally {
      await fetchDecks();
      setTranslateProgress(null);
    }
  }

  // Nombre de cartes dues par deck, et total tous decks confondus, pour le
  // résumé du jour : éviter d'avoir à rentrer dans chaque deck pour savoir
  // ce qu'il y a à réviser.
  const decksWithDueCount = decks
    .map((deck) => ({
      deck,
      dueCount: deck.cards.filter((card) => isCardDue(card.dueAt)).length,
    }))
    .filter((entry) => entry.dueCount > 0)
    .sort((a, b) => b.dueCount - a.dueCount);
  const totalDueCount = decksWithDueCount.reduce((sum, entry) => sum + entry.dueCount, 0);

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <ScreenPager
          label="Écrans des decks"
          desktopClassName=""
          screens={[
            {
              key: "today",
              title: "Aujourd'hui",
              content: (
                <>
                  <TodayPanel />
                </>
              ),
            },
            // Un écran par panneau : regroupés seulement s'ils tiennent ensemble
            // (à trois sur un écran, la progression chargée faisait déborder).
            { key: "defi", title: "Défi du jour", content: <DailyChallengeCard /> },
            { key: "phrase", title: "Phrase du jour", content: <DailySentenceCard /> },
            { key: "jlpt", title: "Progression JLPT", content: <JlptProgressPanel /> },
            {
              key: "due",
              title: "À réviser",
              content: (
                <>
                  <header className="mb-3 sm:mb-8">
                    <h1 className="text-[var(--ink)]">Decks</h1>
                    <p className="mt-2 max-w-2xl text-[var(--muted)] max-md:text-sm">
                      Tes listes de vocabulaire. Ouvre un deck pour t&apos;entraîner, ou crée-en un nouveau.
                    </p>
                  </header>

                  <Link
                    href="/decks/officiels"
                    className="token-card mb-3! flex items-center gap-4 sm:mb-8! transition hover:border-[var(--accent)]"
                  >
                    <span className="text-3xl" aria-hidden="true">
                      📚
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold text-[var(--ink)]">Decks officiels JLPT N5 à N1</span>
                      <span className="block text-sm text-[var(--muted)] max-md:hidden">
                        Le vocabulaire et les kanji des leçons, prêts à réviser.
                      </span>
                    </span>
                    <span className="text-[var(--muted)]" aria-hidden="true">
                      →
                    </span>
                  </Link>

                  {decks.length > 0 ? (
                    <section className="panel sm:mb-10">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-4">
                        <h2 className="text-[var(--ink)]">À réviser aujourd&apos;hui</h2>
                        <div className="flex items-center gap-3">
                          <span className="count-badge" aria-label={`${totalDueCount} carte(s) à réviser`}>
                            {totalDueCount}
                          </span>
                          {totalDueCount > 0 ? (
                            <Link href="/decks/reviser" className="primary-button">
                              Réviser tout →
                            </Link>
                          ) : null}
                        </div>
                      </div>

                      {decksWithDueCount.length > 0 ? (
                        <ul className="flex flex-col">
                          {decksWithDueCount.map(({ deck, dueCount }) => (
                            <li key={deck.id} className="border-b border-[var(--line)]">
                              <Link
                                href={`/decks/${deck.id}`}
                                className="flex items-baseline justify-between gap-4 px-1 py-3 text-[var(--ink)] hover:bg-[var(--tint)]"
                              >
                                <span className="font-medium">{deck.name}</span>
                                <span className="mono text-sm text-[var(--accent-dark)]">{dueCount} à revoir →</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-[var(--muted)]">
                          Rien à réviser pour le moment dans tes {decks.length} deck(s).
                        </p>
                      )}
                    </section>
                  ) : null}
                </>
              ),
            },
            {
              key: "all",
              title: "Tous les decks",
              content: (
                <section className="panel">
                  <div className="mb-4 flex items-baseline justify-between gap-4">
                    <h2 className="text-[var(--ink)]">Tous les decks</h2>
                    <span className="mono text-xs text-[var(--muted)]">{decks.length} deck(s)</span>
                  </div>

                  <form
                    onSubmit={(event) => void handleCreateDeck(event)}
                    className="mb-3 flex sm:mb-6 flex-col gap-3 sm:flex-row"
                  >
                    <input
                      value={deckName}
                      onChange={(event) => setDeckName(event.target.value)}
                      placeholder="Nom du nouveau deck"
                      aria-label="Nom du deck"
                      className="min-h-11 flex-1 border border-[var(--ink)] bg-[var(--paper)] px-3 py-2 text-[var(--ink)] outline-none focus:border-[var(--accent)] focus:shadow-[0_0_0_1px_var(--accent)]"
                    />
                    <button type="submit" disabled={isCreatingDeck} className="primary-button">
                      {isCreatingDeck ? "Création..." : "Créer le deck"}
                    </button>
                  </form>

                  {error ? <p className="error-banner mb-4">{error}</p> : null}

                  {missingMeaningCount > 0 ? (
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border border-[var(--line)] bg-[var(--tint)] px-3 py-2 text-sm">
                      <span className="text-[var(--ink)]" aria-live="polite">
                        {translateProgress
                          ? `Traduction en cours… ${translateProgress.done}/${translateProgress.total}`
                          : `${missingMeaningCount} mot(s) sans sens dans tes decks.`}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleTranslateAllMissing()}
                        disabled={translateProgress !== null}
                        className="secondary-button"
                      >
                        {translateProgress ? "Traduction..." : "Tout traduire"}
                      </button>
                    </div>
                  ) : null}

                  {loadError && !isLoading ? <LoadError message={loadError} onRetry={retryLoad} /> : null}

                  {isLoading ? (
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="skeleton h-32" />
                      <div className="skeleton h-32" />
                    </div>
                  ) : decks.length > 0 ? (
                    <PagedList
                      items={decks}
                      pageSize={3}
                      label="decks"
                      className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                      render={(deck, index) => {
                        const dueCount = deck.cards.filter((card) => isCardDue(card.dueAt)).length;
                        const upToDate = deck.cards.length - dueCount;

                        return (
                          <div
                            key={deck.id}
                            className="token-card fade-in-up relative mb-0! flex min-w-0 flex-col gap-3"
                            style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
                          >
                            <div className="flex items-start gap-3">
                              <Link href={`/decks/${deck.id}`} className="block min-w-0 flex-1">
                                <span className="block truncate text-lg font-bold text-[var(--ink)]">
                                  {deck.officialId ? (
                                    <span className="mr-2 rounded-full bg-[var(--accent-soft)] px-2 py-0.5 align-middle text-xs text-[var(--accent-dark)]">
                                      Officiel
                                    </span>
                                  ) : null}
                                  {deck.name}
                                </span>
                                <span className="mt-0.5 line-clamp-2 block text-sm max-md:hidden text-[var(--muted)]">
                                  {deck.description ?? "Deck de vocabulaire pour la pratique quotidienne."}
                                </span>
                              </Link>
                              <button
                                type="button"
                                onClick={(event) => {
                                  event.preventDefault();
                                  event.stopPropagation();
                                  setDeckPendingDeletion(deck);
                                }}
                                aria-label={`Supprimer le deck «\u00A0${deck.name} »`}
                                className="shrink-0 cursor-pointer rounded-full px-1.5 text-[var(--muted)] hover:text-[var(--accent-dark)]"
                              >
                                ✕
                              </button>
                            </div>

                            {deck.cards.length > 0 ? (
                              <div>
                                <div className="mb-1.5 flex items-baseline justify-between text-xs text-[var(--muted)]">
                                  <span>
                                    {upToDate} / {deck.cards.length} à jour
                                  </span>
                                  {dueCount > 0 ? (
                                    <span className="font-semibold text-[var(--accent-dark)]">{dueCount} à revoir</span>
                                  ) : (
                                    <span className="font-semibold text-[var(--success-dark)]">Tout est à jour</span>
                                  )}
                                </div>
                                <ProgressBar rate={upToDate / deck.cards.length} />
                              </div>
                            ) : (
                              <p className="text-xs text-[var(--muted)]">
                                Encore vide&nbsp;: ajoute des mots depuis Analyser.
                              </p>
                            )}
                          </div>
                        );
                      }}
                    />
                  ) : loadError ? null : (
                    <div className="empty-state">
                      <span className="empty-state-icon" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          width="20"
                          height="20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="4" y="6" width="13" height="14" rx="2" />
                          <path d="M8 3h10a2 2 0 0 1 2 2v12" />
                        </svg>
                      </span>
                      <p className="font-medium text-[var(--ink)]">Pas encore de deck.</p>
                      <p className="mt-1 max-w-sm text-sm text-[var(--muted)]">
                        Analyse une réplique et ajoute un mot&nbsp;: ton premier deck se crée tout seul.
                      </p>
                      <Link href="/" className="primary-button mt-4">
                        Analyser une réplique
                      </Link>
                    </div>
                  )}
                </section>
              ),
            },
          ]}
        />
      </div>

      <ConfirmDialog
        open={deckPendingDeletion !== null}
        title={"Supprimer ce deck\u202F?"}
        description={
          deckPendingDeletion
            ? deckPendingDeletion.officialId
              ? `Tu ne suivras plus «\u00A0${deckPendingDeletion.name}\u00A0» et ta progression sera perdue. Tu pourras le suivre à nouveau depuis les decks officiels.`
              : `« ${deckPendingDeletion.name}\u00A0» et ses ${deckPendingDeletion.cards.length} carte(s) seront supprimés définitivement.`
            : undefined
        }
        confirmLabel="Supprimer"
        danger
        onConfirm={() => {
          if (deckPendingDeletion) {
            void handleDeleteDeck(deckPendingDeletion.id);
          }
          setDeckPendingDeletion(null);
        }}
        onCancel={() => setDeckPendingDeletion(null)}
      />
    </main>
  );
}
