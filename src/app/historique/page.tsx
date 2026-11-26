"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { z } from "zod";

import { LoadError } from "@/components/load-error";
import { SearchField } from "@/components/reference-toolbar";
import { TryQuotes } from "@/components/try-quotes";
import { apiJson, errorMessageOf, logLoadError } from "@/shared/api/client";
import type { SourceTextSummary } from "@/types/shared";

const LOAD_FAILED = "Impossible de récupérer l'historique";

// GET /api/source-texts : une page de l'historique.
const sourceTextSummarySchema: z.ZodType<SourceTextSummary> = z.looseObject({
  id: z.string(),
  content: z.string(),
  title: z.string().nullable(),
  createdAt: z.string(),
  origin: z.string().nullish(),
  category: z.string().nullish(),
});
const historyPageSchema = z.looseObject({
  sourceTexts: z.array(sourceTextSummarySchema),
  total: z.number().optional(),
  hasMore: z.boolean().optional(),
});

const PAGE_SIZE = 12;

// Libellés lisibles pour l'origine d'un texte, affichés en petit badge.
const ORIGIN_LABELS: Record<string, string> = {
  manual: "Collé à la main",
  "anime-quote": "Réplique d'anime",
  "news-summary": "Actualité simplifiée",
  "nippon-news-rss": "Actualité réelle",
  "daily-dialogue": "Dialogue quotidien",
  "literary-excerpt": "Extrait littéraire",
};

// Page listant tout l'historique des textes analysés (contrairement à la
// page d'accueil, qui n'en montre que les 6 derniers), avec une recherche
// sur le titre et le contenu.
export default function HistoriquePage() {
  const [query, setQuery] = useState("");
  // Valeur réellement utilisée pour la recherche, mise à jour 300ms après la
  // dernière frappe : évite de relancer une requête (et le flash de
  // "Chargement...") à chaque caractère tapé.
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [sourceTexts, setSourceTexts] = useState<SourceTextSummary[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Relancé par « Réessayer ».
  const [attempt, setAttempt] = useState(0);

  // Va chercher une page de résultats (première page si offset est omis).
  async function loadPage(searchQuery: string, offset = 0) {
    const params = new URLSearchParams({ limit: String(PAGE_SIZE), offset: String(offset) });
    if (searchQuery) {
      params.set("q", searchQuery);
    }

    const data = await apiJson(`/api/source-texts?${params.toString()}`, undefined, historyPageSchema, {
      errorMessage: LOAD_FAILED,
    });
    return { sourceTexts: data.sourceTexts, total: data.total ?? 0, hasMore: data.hasMore ?? false };
  }

  // Attend une pause de frappe avant de répercuter la recherche.
  useEffect(() => {
    const timeoutId = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  // Relance la recherche depuis le début à chaque changement de requête
  // (une fois la frappe stabilisée, voir l'effet ci-dessus).
  useEffect(() => {
    let cancelled = false;

    async function runSearch() {
      setIsLoading(true);
      setError(null);

      try {
        const result = await loadPage(debouncedQuery);
        if (cancelled) {
          return;
        }
        setSourceTexts(result.sourceTexts);
        setTotal(result.total);
        setHasMore(result.hasMore);
      } catch (requestError) {
        if (cancelled) {
          return;
        }
        logLoadError("Chargement de l'historique", requestError);
        setError(errorMessageOf(requestError, LOAD_FAILED));
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void runSearch();

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, attempt]);

  // Charge la page suivante et l'ajoute à la liste déjà affichée.
  async function handleLoadMore() {
    setIsLoadingMore(true);
    setError(null);

    try {
      const result = await loadPage(debouncedQuery, sourceTexts.length);
      setSourceTexts((current) => [...current, ...result.sourceTexts]);
      setTotal(result.total);
      setHasMore(result.hasMore);
    } catch (requestError) {
      logLoadError("Chargement de la suite de l'historique", requestError);
      setError(errorMessageOf(requestError, LOAD_FAILED));
    } finally {
      setIsLoadingMore(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="fade-in-up mb-8">
          <p className="eyebrow mb-1">Historique</p>
          <h1 className="text-[var(--ink)]">Tous tes textes analysés</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:mt-3">
            Rouvre un texte pour retrouver ses mots et continuer à en ajouter à tes decks.
          </p>
        </header>

        <section className="panel">
          {/* Aucun texte encore : pas de recherche, place à l'invitation. */}
          {isLoading || total > 0 || debouncedQuery ? (
            <>
              <form onSubmit={handleSubmit} className="mb-3">
                <SearchField
                  value={query}
                  onChange={setQuery}
                  placeholder="Rechercher dans le titre ou le contenu"
                  label="Rechercher dans l'historique"
                />
              </form>
              <p className="mb-4 text-sm text-[var(--muted)]">
                {total} texte{total > 1 ? "s" : ""}
              </p>
            </>
          ) : null}

          {error ? <LoadError message={error} onRetry={() => setAttempt((count) => count + 1)} /> : null}

          {isLoading ? (
            <div className="grid gap-3 md:grid-cols-2 md:gap-x-10">
              <div className="skeleton h-28" />
              <div className="skeleton h-28" />
              <div className="skeleton h-28" />
              <div className="skeleton h-28" />
            </div>
          ) : sourceTexts.length > 0 ? (
            <>
              <div className="grid gap-3 md:grid-cols-2">
                {sourceTexts.map((sourceText) => (
                  <Link
                    key={sourceText.id}
                    href={`/?sourceTextId=${sourceText.id}`}
                    className="token-card group mb-0! flex flex-col text-left"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <time className="mono text-xs text-[var(--muted)]" dateTime={sourceText.createdAt}>
                        {new Date(sourceText.createdAt).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </time>
                      {sourceText.origin ? (
                        <span className="rounded-full bg-[var(--tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--muted)]">
                          {ORIGIN_LABELS[sourceText.origin] ?? sourceText.origin}
                        </span>
                      ) : null}
                    </div>
                    {sourceText.title ? (
                      <p className="mt-1.5 text-sm font-semibold text-[var(--accent-dark)]">{sourceText.title}</p>
                    ) : null}
                    <p className="mt-2 line-clamp-2 text-base leading-7 text-[var(--ink)]" lang="ja">
                      {sourceText.content}
                    </p>
                    <span className="mt-2 text-xs font-semibold text-[var(--muted)] transition-colors group-hover:text-[var(--accent-dark)]">
                      Rouvrir l&apos;analyse →
                    </span>
                  </Link>
                ))}
              </div>

              {hasMore ? (
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => void handleLoadMore()}
                    disabled={isLoadingMore}
                    className="secondary-button"
                  >
                    {isLoadingMore ? "Chargement..." : "Charger plus"}
                  </button>
                </div>
              ) : null}
            </>
          ) : error ? null : (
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
                  <path d="M6 3h9l3 3v15H6z" />
                  <path d="M9 10h6M9 14h6" />
                </svg>
              </span>
              <p className="font-medium text-[var(--ink)]">
                {debouncedQuery ? "Aucun texte ne correspond à la recherche." : "Aucun texte analysé pour le moment."}
              </p>
              {!debouncedQuery ? (
                <p className="mt-2 text-sm text-[var(--muted)]">
                  <Link href="/" className="link-button text-sm!">
                    Analyse un premier texte
                  </Link>{" "}
                  : il apparaîtra ici.
                </p>
              ) : null}
              {!debouncedQuery ? <TryQuotes /> : null}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
