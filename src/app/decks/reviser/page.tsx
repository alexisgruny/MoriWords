"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { ContextExample } from "@/components/context-example";
import { FollowOfficialDeck } from "@/components/follow-official-deck";
import { GradeButtons, ReviewDone, SessionProgress, qualityForKey } from "@/components/review-controls";
import { SpeakButton } from "@/components/speak-button";
import { type WordWritingResult, WriteWord, hasKanjiToWrite } from "@/components/write-word";
import { useToast } from "@/components/toast-provider";
import { buildQuizChoices, completeLures } from "@/lib/decks/card-utils";
import { hasKanji } from "@/lib/japanese/script";
import { QCM_CORRECT_QUALITY, QCM_WRONG_QUALITY, isLearningCard } from "@/lib/srs/new-cards";
import type { DueCard } from "@/types/shared";

// Page « Réviser tout » : enchaîne les cartes dues de tous les decks, sans
// avoir à entrer dans chacun. Un mot nouveau se découvre en QCM (son sens
// parmi quatre) jusqu'à deux bonnes réponses d'affilée ; ensuite, le mot seul
// et son sens à retrouver de mémoire. Le mode contexte reste propre à chaque
// deck (page /decks/[deckId]).
const WRITE_MODE_KEY = "moriwords-ecrire-kanji";

export default function ReviewAllDuePage() {
  const { showToast } = useToast();

  const [dueCards, setDueCards] = useState<DueCard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);
  const [undoableCard, setUndoableCard] = useState<{ id: string; deckId: string } | null>(null);
  const [isUndoing, setIsUndoing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionReviewed, setSessionReviewed] = useState(0);
  // Sens d'autres cartes du compte : les pièges du QCM.
  const [distractors, setDistractors] = useState<string[]>([]);
  const [quizChoice, setQuizChoice] = useState<string | null>(null);
  // « Écrire les kanji » : les mots déjà découverts s'écrivent trait par trait
  // au lieu d'être lus (les nouveaux passent d'abord par le QCM).
  const [writeMode, setWriteMode] = useState(false);
  // Choix retenu dans le navigateur (lu après le premier rendu : le rendu
  // serveur ne connaît pas le stockage local).
  useEffect(() => {
    let saved = false;
    try {
      saved = window.localStorage.getItem(WRITE_MODE_KEY) === "1";
    } catch {
      // Stockage indisponible : interrupteur éteint.
    }
    if (saved) queueMicrotask(() => setWriteMode(true));
  }, []);
  const [writeResult, setWriteResult] = useState<(WordWritingResult & { cardId: string }) | null>(null);

  useEffect(() => {
    void loadDueCards();
  }, []);

  async function loadDueCards() {
    try {
      const response = await fetch("/api/decks/due");
      const data: unknown = await response.json();

      if (response.ok && typeof data === "object" && data !== null && "cards" in data && Array.isArray(data.cards)) {
        setDueCards(data.cards as DueCard[]);
        if ("distractors" in data && Array.isArray(data.distractors)) setDistractors(data.distractors as string[]);
      } else {
        setError("Impossible de charger les cartes à réviser.");
      }
    } catch {
      setError("Impossible de charger les cartes à réviser.");
    } finally {
      setIsLoading(false);
    }
  }

  const activeCard = dueCards[0];
  // QCM pour un mot en découverte, s'il y a assez de sens pour les pièges.
  const quizChoices = useMemo(
    () =>
      activeCard && isLearningCard(activeCard) && activeCard.meaning
        ? buildQuizChoices(activeCard.meaning, completeLures(activeCard.lures ?? [], distractors, activeCard.meaning))
        : [],
    // Une fois par carte : les choix ne se mélangent pas à chaque rendu.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeCard?.id, distractors.length],
  );
  const isQuiz = quizChoices.length === 4;
  const writeTarget = activeCard ? (activeCard.written ?? activeCard.lemma) : "";
  const isWriting = writeMode && !isQuiz && Boolean(activeCard) && hasKanjiToWrite(writeTarget);
  const cardWriteResult = writeResult && activeCard && writeResult.cardId === activeCard.id ? writeResult : null;

  function chooseQuiz(card: DueCard, choice: string) {
    if (quizChoice || isReviewing) return;
    setQuizChoice(choice);
    // Le temps de lire le verdict, puis la note SM-2 correspondante.
    setTimeout(() => void submitReview(card, choice === card.meaning ? QCM_CORRECT_QUALITY : QCM_WRONG_QUALITY), 1500);
  }

  // Raccourcis clavier : espace/entrée révèle la réponse, 0-5 note la carte
  // (voir la même logique et sa justification sur la page d'entraînement
  // par deck, src/app/decks/[deckId]/page.tsx).
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (!activeCard || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA"].includes(target.tagName)) {
        return;
      }

      if (isQuiz) {
        const index = Number(event.key) - 1;
        if (index >= 0 && index < quizChoices.length) {
          event.preventDefault();
          chooseQuiz(activeCard, quizChoices[index]);
        }
        return;
      }

      if (!showAnswer) {
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          setShowAnswer(true);
        }

        return;
      }

      if (isReviewing) {
        return;
      }

      const quality = qualityForKey(event.key);

      if (quality !== null) {
        event.preventDefault();
        void submitReview(activeCard, quality);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // submitReview est recréée à chaque rendu mais ne ferme que sur l'état
    // déjà listé ci-dessous ; on l'omet pour ne pas rebrancher l'écouteur à
    // chaque rendu.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCard, showAnswer, isReviewing, isQuiz, quizChoices, quizChoice]);

  async function submitReview(card: DueCard, quality: number) {
    setIsReviewing(true);
    setError(null);

    try {
      const response = await fetch(`/api/decks/${card.deckId}/cards/${card.id}/review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quality }),
      });
      const data: unknown = await response.json();

      if (!response.ok || typeof data !== "object" || data === null) {
        throw new Error("Impossible de mettre à jour la révision");
      }

      if ("error" in data && typeof data.error === "string") {
        throw new Error(data.error);
      }

      await loadDueCards();
      setShowAnswer(false);
      setQuizChoice(null);
      setUndoableCard({ id: card.id, deckId: card.deckId });
      setSessionReviewed((count) => count + 1);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Une erreur est survenue pendant la révision.");
    } finally {
      setIsReviewing(false);
    }
  }

  async function handleUndoReview(card: { id: string; deckId: string }) {
    setIsUndoing(true);

    try {
      const response = await fetch(`/api/decks/${card.deckId}/cards/${card.id}/undo-review`, {
        method: "POST",
      });
      const data: unknown = await response.json();

      if (!response.ok || typeof data !== "object" || data === null) {
        throw new Error("Impossible d'annuler la révision");
      }

      if ("error" in data && typeof data.error === "string") {
        throw new Error(data.error);
      }

      await loadDueCards();
      setUndoableCard(null);
      setSessionReviewed((count) => Math.max(0, count - 1));
      showToast("Révision annulée.");
    } catch (requestError) {
      showToast(requestError instanceof Error ? requestError.message : "L'annulation a échoué.", "error");
    } finally {
      setIsUndoing(false);
    }
  }

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="mb-3 sm:mb-8">
          <Link href="/decks" className="eyebrow">
            ← Decks
          </Link>
          <h1 className="mt-1 text-[var(--ink)]">Réviser tout</h1>
          <p className="mt-2 text-[var(--muted)] max-md:hidden">
            Toutes les cartes dues, tous decks confondus, dans l&apos;ordre des plus en retard.
          </p>
        </header>

        {error ? <p className="error-banner mb-6">{error}</p> : null}

        <section className="panel">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            {/* Le titre de la page dit déjà « Réviser tout » : ici, ce qui reste à faire. */}
            <p className="text-sm text-[var(--muted)]">
              <strong className="text-lg text-[var(--ink)]">{dueCards.length}</strong> à revoir aujourd&apos;hui
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-pressed={writeMode}
                onClick={() => {
                  const next = !writeMode;
                  setWriteMode(next);
                  try {
                    window.localStorage.setItem(WRITE_MODE_KEY, next ? "1" : "0");
                  } catch {
                    // Stockage indisponible : le choix vaut pour cette visite.
                  }
                  setShowAnswer(false);
                }}
                className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition ${
                  writeMode
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-dark)]"
                    : "border-[var(--line-strong)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--ink)]"
                }`}
              >
                ✍️ Écrire les kanji
              </button>
              {undoableCard ? (
                <button
                  type="button"
                  onClick={() => void handleUndoReview(undoableCard)}
                  disabled={isUndoing}
                  className="link-button"
                >
                  {isUndoing ? (
                    "Annulation..."
                  ) : (
                    // Téléphone : libellé court, sur la ligne du titre (il passait à la ligne).
                    <>
                      <span className="md:hidden" aria-hidden="true">
                        ↶ Annuler
                      </span>
                      <span className="max-md:sr-only">Annuler la dernière réponse</span>
                    </>
                  )}
                </button>
              ) : null}
            </div>
          </div>

          <SessionProgress reviewed={sessionReviewed} remaining={dueCards.length} />

          {isLoading ? (
            <div className="skeleton h-64 rounded-2xl" />
          ) : activeCard ? (
            <>
              <div
                key={activeCard.id}
                data-write-card=""
                className="fade-in-up scroll-mt-2 rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-6 text-center max-md:p-4 sm:p-8"
              >
                <Link href={`/decks/${activeCard.deckId}`} className="link-button text-sm!">
                  {activeCard.deck.name}
                </Link>
                {isQuiz ? (
                  <p className="mt-1 text-xs font-semibold text-[var(--accent-dark)]">Nouveau mot · choisis son sens</p>
                ) : null}
                {isWriting ? (
                  <>
                    <p className="mt-1 text-xs font-semibold text-[var(--accent-dark)]">Écris ce mot en kanji</p>
                    {/* Sens et lecture sur une ligne : la case d'écriture tient mieux sur téléphone. */}
                    <p className="mt-2 text-2xl font-bold text-[var(--ink)]">
                      {activeCard.meaning ?? "Sens à compléter"}
                      {(activeCard.reading ?? (activeCard.written ? activeCard.lemma : null)) ? (
                        <span className="ml-2 text-sm font-normal text-[var(--muted)]" lang="ja">
                          {activeCard.reading ?? activeCard.lemma}
                        </span>
                      ) : null}
                    </p>
                    {showAnswer ? (
                      <div className="fade-in-up mt-4 border-t border-dashed border-[var(--line-strong)] pt-4">
                        <p className="text-4xl font-bold text-[var(--ink)]" lang="ja">
                          {writeTarget}
                        </p>
                        {cardWriteResult ? (
                          <p
                            className={`mt-2 text-sm font-semibold ${cardWriteResult.success && !cardWriteResult.assisted ? "text-[var(--success-dark)]" : "text-[var(--accent-dark)]"}`}
                            role="status"
                          >
                            {cardWriteResult.assisted
                              ? "Écrit avec le modèle\u00A0: à revoir."
                              : cardWriteResult.success
                                ? cardWriteResult.mistakes === 0
                                  ? "✓ Parfait\u202F!"
                                  : "✓ Réussi, avec une petite erreur."
                                : `✗ ${cardWriteResult.mistakes} erreurs de trait\u00A0: à revoir.`}
                          </p>
                        ) : null}
                        {activeCard.context ? <ContextExample context={activeCard.context} /> : null}
                      </div>
                    ) : (
                      <WriteWord
                        key={activeCard.id}
                        word={writeTarget}
                        onDone={(result) => {
                          setWriteResult({ ...result, cardId: activeCard.id });
                          setShowAnswer(true);
                        }}
                      />
                    )}
                  </>
                ) : (
                  <>
                    {/* Mot découvert (après le QCM) : son écriture en kanji, les kana en lecture. */}
                    <p className="mt-3 text-5xl font-bold text-[var(--ink)]" lang="ja">
                      {!isQuiz && activeCard.written ? activeCard.written : activeCard.lemma}
                    </p>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                      {!isQuiz && activeCard.written
                        ? activeCard.lemma
                        : (activeCard.reading ?? (hasKanji(activeCard.lemma) ? "lecture inconnue" : ""))}
                    </p>
                  </>
                )}

                {showAnswer && !isWriting ? (
                  <div className="fade-in-up mt-5 border-t border-dashed border-[var(--line-strong)] pt-5">
                    <p className="flex items-center justify-center gap-2 text-sm font-semibold text-[var(--accent-dark)]">
                      Réponse
                      <SpeakButton text={activeCard.reading ?? activeCard.lemma} label="Écouter le mot" size="sm" />
                    </p>
                    <p className="mt-1 text-lg font-medium text-[var(--ink)]">
                      {activeCard.meaning ?? "Sens à compléter"}
                    </p>
                    {activeCard.context ? <ContextExample context={activeCard.context} /> : null}
                  </div>
                ) : null}
              </div>

              <div className="mt-4 flex flex-wrap justify-center gap-3">
                {isQuiz ? (
                  <>
                    {quizChoice ? (
                      <p
                        className={`w-full rounded-xl border px-4 py-2.5 text-sm font-semibold ${
                          quizChoice === activeCard.meaning
                            ? "border-[var(--success)] bg-[var(--success-soft)] text-[var(--success-dark)]"
                            : "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-dark)]"
                        }`}
                        role="status"
                      >
                        {quizChoice === activeCard.meaning
                          ? "✓ Bonne réponse\u202F!"
                          : `✗ C'était\u00A0: ${activeCard.meaning}`}
                      </p>
                    ) : null}
                    <div className="grid w-full gap-2 sm:grid-cols-2">
                      {quizChoices.map((choice, index) => {
                        const isRight = quizChoice !== null && choice === activeCard.meaning;
                        const isWrongPick = quizChoice === choice && choice !== activeCard.meaning;
                        return (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => chooseQuiz(activeCard, choice)}
                            disabled={quizChoice !== null || isReviewing}
                            className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-4 py-2 text-left text-[var(--ink)] disabled:cursor-default ${
                              isRight
                                ? "border-[var(--success)] bg-[var(--success-soft)]"
                                : isWrongPick
                                  ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                                  : "border-[var(--line-strong)] bg-[var(--paper)] hover:border-[var(--ink)]"
                            }`}
                          >
                            <span className="kbd shrink-0 max-md:hidden">{index + 1}</span>
                            <span className="flex-1">{choice}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : isWriting && !showAnswer ? (
                  <button type="button" onClick={() => setShowAnswer(true)} className="link-button">
                    Passer l&apos;écriture (afficher la réponse)
                  </button>
                ) : isWriting && cardWriteResult ? (
                  // Noté comme un QCM : réussi (au plus une erreur par kanji, sans le modèle) ou à revoir.
                  <button
                    type="button"
                    onClick={() =>
                      void submitReview(
                        activeCard,
                        cardWriteResult.success && !cardWriteResult.assisted ? QCM_CORRECT_QUALITY : QCM_WRONG_QUALITY,
                      )
                    }
                    disabled={isReviewing}
                    className="primary-button w-full sm:w-auto"
                  >
                    Carte suivante →
                  </button>
                ) : !showAnswer ? (
                  <button type="button" onClick={() => setShowAnswer(true)} className="primary-button w-full sm:w-auto">
                    Afficher la réponse{" "}
                    <span className="kbd ml-1.5 border-white/40! bg-transparent! text-white">espace</span>
                  </button>
                ) : (
                  <GradeButtons onGrade={(quality) => void submitReview(activeCard, quality)} disabled={isReviewing} />
                )}
              </div>
            </>
          ) : (
            <ReviewDone
              reviewed={sessionReviewed}
              emptyHint="Aucun deck n'a de carte due. Reviens plus tard, ou ajoute de nouveaux mots."
              emptyActions={
                <>
                  <FollowOfficialDeck officialId="jlpt-n5" label="Réviser le deck N5 →" />
                  <Link href="/jeux" className="secondary-button">
                    Un mini-jeu en attendant
                  </Link>
                </>
              }
            />
          )}
        </section>
      </div>
    </main>
  );
}
