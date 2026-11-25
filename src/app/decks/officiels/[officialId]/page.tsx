import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FollowOfficialDeck } from "@/components/follow-official-deck";
import { PagedBlocks } from "@/components/paged-list";
import { SpeakButton } from "@/components/speak-button";
import { OFFICIAL_DECKS, findOfficialDeck, officialDeckCards } from "@/lib/decks/official-decks";
import { jlptBadgeClass } from "@/lib/jlpt-badge";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return OFFICIAL_DECKS.map((deck) => ({ officialId: deck.id }));
}

export async function generateMetadata({ params }: PageProps<"/decks/officiels/[officialId]">): Promise<Metadata> {
  const deck = findOfficialDeck((await params).officialId);
  if (!deck) return { title: "Decks officiels · MoriWords" };
  // Titre calé sur les recherches « vocabulaire JLPT N5 » : nombre de mots et de kanji.
  const cards = officialDeckCards(deck);
  const words = cards.filter((card) => card.kind === "mot").length;
  const kanji = cards.length - words;
  return pageMetadata({
    title: `Vocabulaire JLPT ${deck.level} en français\u00A0: ${words} mots et ${kanji} kanji · MoriWords`,
    description: `Les ${words} mots et ${kanji} kanji du JLPT ${deck.level} avec leur lecture et leur traduction en français, à réviser gratuitement en répétition espacée.`,
    path: `/decks/officiels/${deck.id}`,
  });
}

// Les cartes d'un deck officiel, lisibles par tous (mots puis kanji).
export default async function OfficialDeckPage({ params }: PageProps<"/decks/officiels/[officialId]">) {
  const deck = findOfficialDeck((await params).officialId);
  if (!deck) {
    notFound();
  }
  const cards = officialDeckCards(deck);

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:gap-5">
        <header className="fade-in-up">
          <p className="text-sm">
            <Link href="/decks/officiels" className="link-button text-sm!">
              ← Decks officiels
            </Link>
          </p>
          <h1 className="mt-1 text-[var(--ink)] sm:mt-3">
            <span className={`${jlptBadgeClass(deck.level)} mr-2 align-middle`}>{deck.level}</span>
            {deck.name}
          </h1>
          <p className="mt-2 text-[var(--muted)] max-md:text-sm">
            {deck.description} {cards.length} cartes, qui suivent les leçons&nbsp;: elles ne se modifient pas.
          </p>
          <div className="mt-3 sm:mt-4">
            <FollowOfficialDeck officialId={deck.id} />
          </div>
        </header>

        {/* Mots puis kanji, par pages sur téléphone (tout doit tenir sur un écran). */}
        <section className="panel" aria-label="Cartes du deck">
          <PagedBlocks
            pageSize={8}
            label="cartes"
            className="grid grid-cols-2 gap-2"
            blocks={cards.map((card) => (
              <div
                key={card.lemma}
                className="flex min-w-0 items-center gap-2 rounded-xl border border-[var(--line)] px-2.5 py-1.5 sm:px-3 sm:py-2"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-lg font-semibold text-[var(--ink)]" lang="ja">
                    {card.lemma}
                    {card.kind === "kanji" ? (
                      <span className="ml-1 align-middle text-[0.65rem] font-semibold text-[var(--accent-dark)]">
                        kanji
                      </span>
                    ) : null}
                  </p>
                  {card.reading ? (
                    <p className="truncate text-xs text-[var(--muted)]" lang="ja">
                      {card.reading}
                    </p>
                  ) : null}
                  <p className="truncate text-sm text-[var(--muted)]">{card.meaning}</p>
                </div>
                {card.kind === "mot" ? (
                  <SpeakButton text={card.reading ?? card.lemma} label="Écouter le mot" size="sm" />
                ) : null}
              </div>
            ))}
          />
        </section>
      </div>
    </main>
  );
}
