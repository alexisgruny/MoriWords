import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ScreenPager } from "@/components/paged-list";
import { SpeakButton } from "@/components/speak-button";
import { conjugationFormPath, findConjugationForm } from "@/lib/conjugation/form-pages";
import { ANIME_TITLES } from "@/lib/games/anime";
import { ANIME_QUOTES, findQuote } from "@/lib/games/anime-quotes";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

// Fiche d'une réplique culte : lecture, traduction, contexte, mot à mot et
// titre japonais de l'anime. Contenu écrit à la main, sans IA.
export function generateStaticParams() {
  return ANIME_QUOTES.map((quote) => ({ slug: quote.slug }));
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export async function generateMetadata({ params }: PageProps<"/repliques-anime/[slug]">): Promise<Metadata> {
  const quote = findQuote((await params).slug);
  if (!quote) return { title: "Répliques d'animes · MoriWords" };
  return pageMetadata({
    title: `« ${capitalize(quote.romaji)} » (${quote.anime})\u00A0: signification · MoriWords`,
    description:
      `${quote.ja} (${quote.romaji}) veut dire «\u00A0${quote.fr.replace(/[.!…]$/, "")} ». ${quote.context}`.slice(
        0,
        300,
      ),
    path: `/repliques-anime/${quote.slug}`,
  });
}

export default async function AnimeQuotePage({ params }: PageProps<"/repliques-anime/[slug]">) {
  const quote = findQuote((await params).slug);
  if (!quote) {
    notFound();
  }
  const title = ANIME_TITLES.find((anime) => anime.fr === quote.anime);
  const form = quote.grammar ? findConjugationForm(quote.grammar) : undefined;
  const sameAnime = ANIME_QUOTES.filter((other) => other.anime === quote.anime && other.slug !== quote.slug);
  const index = ANIME_QUOTES.findIndex((other) => other.slug === quote.slug);
  const others = [1, 2, 3]
    .map((step) => ANIME_QUOTES[(index + step) % ANIME_QUOTES.length])
    .filter((other) => other.anime !== quote.anime);
  const path = `/repliques-anime/${quote.slug}`;

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${quote.ja} (${quote.romaji})\u00A0: signification`,
            description: quote.context,
            inLanguage: "fr",
            url: `${SITE_URL}${path}`,
            about: { "@type": "TVSeries", name: quote.anime },
            author: { "@type": "Organization", name: "MoriWords", url: SITE_URL },
          },
          breadcrumbJsonLd([
            { name: "Répliques d'animes", path: "/repliques-anime" },
            { name: quote.romaji, path },
          ]),
        ]}
      />
      <article className="mx-auto flex max-w-3xl flex-col gap-3 sm:gap-6">
        <header className="fade-in-up">
          <p className="text-sm">
            <Link href="/repliques-anime" className="link-button text-sm!">
              ← Répliques d&apos;animes
            </Link>
          </p>
          <h1 className="mt-1 text-xl! text-[var(--ink)] sm:mt-2 sm:text-[2rem]!">
            « {capitalize(quote.romaji)} »&nbsp;: que veut dire cette réplique de {quote.anime} ?
          </h1>
        </header>

        <ScreenPager
          label={`Écrans de la réplique ${quote.romaji}`}
          desktopClassName="flex flex-col gap-5"
          screens={[
            {
              key: "replique",
              title: "La réplique",
              content: (
                <section className="panel text-center">
                  <p className="text-3xl leading-snug font-bold text-[var(--ink)] max-md:text-2xl" lang="ja">
                    {quote.ja}
                  </p>
                  <p className="mt-2 flex flex-wrap items-center justify-center gap-2 text-[var(--ink)]">
                    <span lang="ja">{quote.kana}</span>
                    <SpeakButton text={quote.kana} label="Écouter la réplique" size="sm" />
                  </p>
                  <p className="text-sm text-[var(--muted)]">{quote.romaji}</p>
                  <p className="mt-3 text-lg font-semibold text-[var(--ink)]">« {quote.fr} »</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Dit par {quote.speaker}, dans {quote.anime}.
                  </p>
                </section>
              ),
            },
            {
              key: "contexte",
              title: "Contexte et mot à mot",
              content: (
                <section className="panel">
                  <h2 className="text-lg font-bold text-[var(--ink)]">Quand est-ce dit&#8239;?</h2>
                  <p className="mt-2 leading-[1.6] text-[var(--ink)] max-md:text-[0.95rem] max-md:leading-[1.5]">
                    {quote.context}
                  </p>
                  <h2 className="mt-4 text-lg font-bold text-[var(--ink)]">Mot à mot</h2>
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {quote.parts.map((part) => (
                      <li key={part.ja} className="border-l-2 border-[var(--accent)] pl-3 max-md:text-[0.95rem]">
                        <span className="font-semibold text-[var(--ink)]" lang="ja">
                          {part.ja}
                        </span>{" "}
                        <span className="text-[var(--muted)]">: {part.fr}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ),
            },
            {
              key: "suite",
              title: "Pour aller plus loin",
              content: (
                <section className="panel flex flex-col gap-3">
                  <h2 className="text-lg font-bold text-[var(--ink)]">Pour aller plus loin</h2>
                  {title ? (
                    <p className="text-sm text-[var(--ink)]">
                      Le titre au Japon&nbsp;:{" "}
                      <span className="font-semibold" lang="ja">
                        {title.ja}
                      </span>{" "}
                      <span className="text-[var(--muted)]">
                        ({title.romaji}), « {title.literal} ».
                      </span>
                    </p>
                  ) : null}
                  {form ? (
                    <Link href={conjugationFormPath(form.id)} className="secondary-button text-center">
                      📖 La grammaire&nbsp;: {form.name}
                    </Link>
                  ) : null}
                  <Link href="/jeux/repliques" className="primary-button text-center">
                    💬 Jouer à reconnaître les répliques →
                  </Link>
                  {[...sameAnime, ...others].length ? (
                    <p className="text-sm text-[var(--muted)]">
                      Autres répliques&nbsp;:{" "}
                      {[...sameAnime, ...others].slice(0, 4).map((other, position) => (
                        <span key={other.slug}>
                          {position > 0 ? " · " : ""}
                          <Link href={`/repliques-anime/${other.slug}`} className="link-button text-sm!">
                            {other.romaji}
                          </Link>
                        </span>
                      ))}
                    </p>
                  ) : null}
                </section>
              ),
            },
          ]}
        />
      </article>
    </main>
  );
}
