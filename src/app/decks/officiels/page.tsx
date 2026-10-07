import type { Metadata } from "next";
import Link from "next/link";

import { FollowOfficialDeck } from "@/components/follow-official-deck";
import { PagedBlocks } from "@/components/paged-list";
import { OFFICIAL_DECKS, officialDeckCards } from "@/lib/decks/official-decks";
import { jlptBadgeClass } from "@/lib/jlpt-badge";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Vocabulaire et kanji du JLPT N5 à N1 : decks de révision · MoriWords",
  path: "/decks/officiels",
  description: "Le vocabulaire et les kanji des leçons, du JLPT N5 au N1, prêts à réviser en répétition espacée.",
});

// Les decks officiels : lisibles par tous, non modifiables. Pour réviser,
// chaque compte suit le deck (copie liée, progression personnelle).
export default function OfficialDecksPage() {
  const decks = OFFICIAL_DECKS.map((deck) => {
    const cards = officialDeckCards(deck);
    return { deck, words: cards.filter((card) => card.kind === "mot").length, kanji: cards.filter((card) => card.kind === "kanji").length };
  });

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:gap-5">
        <header className="fade-in-up">
          <p className="text-sm">
            <Link href="/decks" className="link-button text-sm!">
              ← Decks
            </Link>
          </p>
          <h1 className="mt-1 text-[var(--ink)] sm:mt-3">Decks officiels JLPT</h1>
          <p className="mt-2 text-[var(--muted)] max-md:line-clamp-2 max-md:text-sm">
            Le vocabulaire et les kanji des leçons de chaque niveau, prêts à réviser en répétition espacée. Leur contenu suit les cours et ne se
            modifie pas ; ta progression, elle, t&apos;appartient.
          </p>
        </header>

        <PagedBlocks
          pageSize={2}
          label="decks officiels"
          className="flex flex-col gap-3"
          blocks={decks.map(({ deck, words, kanji }) => (
            <div key={deck.id} className="panel flex flex-col gap-3 max-md:gap-2 max-md:py-3!">
              <div className="flex items-start gap-3">
                <span className={jlptBadgeClass(deck.level)}>{deck.level}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-[var(--ink)]">{deck.name}</span>
                  <span className="hidden text-sm text-[var(--muted)] sm:block">{deck.description}</span>
                  <span className="mt-1 block text-sm text-[var(--ink)]">
                    {words} mots · {kanji} kanji
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <FollowOfficialDeck officialId={deck.id} />
                <Link href={`/decks/officiels/${deck.id}`} className="secondary-button">
                  Voir les cartes
                </Link>
              </div>
            </div>
          ))}
        />
      </div>
    </main>
  );
}
