import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FollowOfficialDeck } from "@/components/follow-official-deck";
import { SpeakButton } from "@/components/speak-button";
import { OFFICIAL_DECKS, findOfficialDeck, officialDeckCards } from "@/lib/decks/official-decks";
import { jlptBadgeClass } from "@/lib/jlpt-badge";

export function generateStaticParams() {
  return OFFICIAL_DECKS.map((deck) => ({ officialId: deck.id }));
}

export async function generateMetadata({ params }: PageProps<"/decks/officiels/[officialId]">): Promise<Metadata> {
  const deck = findOfficialDeck((await params).officialId);
  return deck ? { title: `${deck.name} · MoriWords`, description: deck.description } : { title: "Decks officiels · MoriWords" };
}

// Les cartes d'un deck officiel, lisibles par tous (mots puis kanji).
export default async function OfficialDeckPage({ params }: PageProps<"/decks/officiels/[officialId]">) {
  const deck = findOfficialDeck((await params).officialId);
  if (!deck) {
    notFound();
  }
  const cards = officialDeckCards(deck);
  const groups = [
    { title: "Vocabulaire", cards: cards.filter((card) => card.kind === "mot") },
    { title: "Kanji", cards: cards.filter((card) => card.kind === "kanji") },
  ];

  return (
    <main className="flex-1 px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        <header className="fade-in-up">
          <p className="text-sm">
            <Link href="/decks/officiels" className="link-button text-sm!">
              ← Decks officiels
            </Link>
          </p>
          <p className="mt-3">
            <span className={jlptBadgeClass(deck.level)}>{deck.level}</span>
          </p>
          <h1 className="mt-2 text-[var(--ink)]">{deck.name}</h1>
          <p className="mt-2 text-[var(--muted)]">
            {deck.description} {cards.length} cartes, qui suivent les leçons : elles ne se modifient pas.
          </p>
          <div className="mt-4">
            <FollowOfficialDeck officialId={deck.id} />
          </div>
        </header>

        {groups.map((group) =>
          group.cards.length > 0 ? (
            <section key={group.title} className="panel" aria-label={group.title}>
              <h2 className="text-lg font-bold text-[var(--ink)]">
                {group.title} <span className="text-sm font-normal text-[var(--muted)]">· {group.cards.length}</span>
              </h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {group.cards.map((card) => (
                  <li key={card.lemma} className="flex items-center gap-3 rounded-xl border border-[var(--line)] px-3 py-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-lg font-semibold text-[var(--ink)]" lang="ja">
                        {card.lemma}
                        {card.reading ? <span className="ml-2 text-sm font-normal break-words text-[var(--muted)]">{card.reading}</span> : null}
                      </p>
                      <p className="text-sm text-[var(--muted)]">{card.meaning}</p>
                    </div>
                    {card.kind === "mot" ? <SpeakButton text={card.reading ?? card.lemma} label="Écouter le mot" size="sm" /> : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null,
        )}
      </div>
    </main>
  );
}
