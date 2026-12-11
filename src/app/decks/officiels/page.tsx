import type { Metadata } from "next";
import Link from "next/link";

import { FollowOfficialDeck } from "@/components/follow-official-deck";
import { OFFICIAL_DECKS, officialDeckCards } from "@/lib/decks/official-decks";
import { jlptBadgeClass } from "@/lib/jlpt-badge";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Vocabulaire et kanji du JLPT N5 à N1\u00A0: decks de révision · MoriWords",
  path: "/decks/officiels",
  description: "Le vocabulaire et les kanji des leçons, du JLPT N5 au N1, prêts à réviser en répétition espacée.",
});

// Les decks officiels : lisibles par tous, non modifiables. Pour réviser,
// chaque compte suit le deck (copie liée, progression personnelle).
export default function OfficialDecksPage() {
  const decks = OFFICIAL_DECKS.map((deck) => {
    const cards = officialDeckCards(deck);
    return {
      deck,
      words: cards.filter((card) => card.kind === "mot").length,
      kanji: cards.filter((card) => card.kind === "kanji").length,
    };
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
          <p className="mt-2 text-[var(--muted)] max-md:text-sm">
            Le vocabulaire et les kanji des leçons de chaque niveau, prêts à réviser en répétition espacée. Leur contenu
            suit les cours et ne se modifie pas&#8239;; ta progression, elle, t&apos;appartient.
          </p>
        </header>

        {/* Téléphone : un deck par ligne, les cinq sur un écran (deux par page
            obligeaient à tourner trois pages). La ligne ouvre les cartes. */}
        <div className="flex flex-col gap-3 max-md:gap-2">
          {decks.map(({ deck, words, kanji }) => (
            <div key={deck.id} className="panel flex flex-col gap-3 max-md:flex-row max-md:items-center max-md:py-2.5!">
              <Link
                href={`/decks/officiels/${deck.id}`}
                className="flex min-w-0 flex-1 items-start gap-3 max-md:items-center"
              >
                <span className={jlptBadgeClass(deck.level)}>{deck.level}</span>
                <span className="min-w-0 flex-1">
                  {/* Téléphone : le badge donne déjà le niveau, le nom (tronqué) n'apportait rien. */}
                  <span className="block font-bold text-[var(--ink)] max-md:hidden">{deck.name}</span>
                  <span className="hidden text-sm text-[var(--muted)] sm:block">{deck.description}</span>
                  <span className="mt-1 block text-sm text-[var(--ink)] max-md:mt-0 max-md:font-semibold">
                    {words} mots · {kanji} kanji
                  </span>
                </span>
              </Link>
              <div className="flex flex-wrap items-center gap-3 max-md:shrink-0">
                <FollowOfficialDeck
                  officialId={deck.id}
                  label="Réviser →"
                  className="primary-button max-md:min-h-10! max-md:px-3! max-md:text-sm!"
                />
                <Link href={`/decks/officiels/${deck.id}`} className="secondary-button max-md:hidden">
                  Voir les cartes
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
