import type { Metadata } from "next";
import Link from "next/link";

import { PagedBlocks } from "@/components/paged-list";
import { ANIME_QUOTES } from "@/lib/games/anime-quotes";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Répliques cultes d'animes en japonais\u00A0: sens et traduction · MoriWords",
  description:
    "Omae wa mō shinde iru, tatakae, dattebayo, ryōiki tenkai… Les répliques d'animes les plus célèbres expliquées mot à mot, avec la lecture et l'écoute.",
  path: "/repliques-anime",
});

// Index des répliques cultes : une fiche par réplique, groupées par anime
// (même liste que le jeu « Répliques cultes »).
export default function AnimeQuotesPage() {
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <JsonLd data={breadcrumbJsonLd([{ name: "Répliques d'animes", path: "/repliques-anime" }])} />
      <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:gap-6">
        <header className="fade-in-up">
          <h1 className="text-[var(--ink)]">Répliques cultes d&apos;animes</h1>
          <p className="mt-2 text-[var(--muted)] max-md:text-sm">
            Ce que veulent vraiment dire les phrases qu&apos;on entend dans les animes&nbsp;: la lecture, la traduction
            et chaque mot expliqué.
          </p>
          <p className="mt-1 sm:mt-2">
            <Link href="/jeux/repliques" className="link-button text-sm!">
              💬 Jouer à les reconnaître →
            </Link>
          </p>
        </header>
        <PagedBlocks
          pageSize={5}
          label="répliques"
          className="flex flex-col gap-2"
          blocks={ANIME_QUOTES.map((quote) => (
            <Link
              key={quote.slug}
              href={`/repliques-anime/${quote.slug}`}
              className="token-card mb-0! flex items-baseline justify-between gap-3 transition hover:border-[var(--accent)] max-md:py-2!"
            >
              <span className="min-w-0">
                <span className="block truncate font-bold text-[var(--ink)]" lang="ja">
                  {quote.ja}
                </span>
                <span className="block truncate text-sm text-[var(--muted)]">{quote.fr}</span>
              </span>
              <span className="shrink-0 text-xs text-[var(--muted)] max-sm:max-w-24 max-sm:truncate">
                {quote.anime}
              </span>
            </Link>
          ))}
        />
      </div>
    </main>
  );
}
