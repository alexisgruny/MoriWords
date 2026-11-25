import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AnimeGame } from "@/components/games/anime-game";
import { ChronoGame } from "@/components/games/chrono-game";
import { CrosswordGame } from "@/components/games/crossword-game";
import { MemoryGame } from "@/components/games/memory-game";
import { ParticlesGame } from "@/components/games/particles-game";
import { ShiritoriGame } from "@/components/games/shiritori-game";
import { SortGame } from "@/components/games/sort-game";
import { WordSearchGame } from "@/components/games/word-search-game";
import { GAMES, findGame } from "@/lib/games/catalog";
import { buildSortPool } from "@/lib/games/sort-pool";
import type { GameId } from "@/lib/games/records";
import { pageMetadata } from "@/lib/seo";

const COMPONENTS: Record<GameId, () => React.ReactNode> = {
  memory: MemoryGame,
  chrono: ChronoGame,
  particules: ParticlesGame,
  shiritori: ShiritoriGame,
  "mots-croises": CrosswordGame,
  "mots-meles": WordSearchGame,
  anime: function TitlesGame() {
    return <AnimeGame />;
  },
  // Mots préparés ici (côté serveur) : la page ne reçoit pas les cours entiers.
  tri: function SortGamePage() {
    return <SortGame pool={buildSortPool()} />;
  },
  repliques: function QuotesGame() {
    return <AnimeGame mode="repliques" />;
  },
};

export function generateStaticParams() {
  return GAMES.map((game) => ({ gameId: game.id }));
}

export async function generateMetadata({ params }: PageProps<"/jeux/[gameId]">): Promise<Metadata> {
  const game = findGame((await params).gameId);
  return game
    ? pageMetadata({
        title: `${game.title}\u00A0: jeu pour apprendre le japonais · MoriWords`,
        description: game.summary,
        path: `/jeux/${game.id}`,
      })
    : { title: "Mini-jeux · MoriWords" };
}

export default async function GamePage({ params }: PageProps<"/jeux/[gameId]">) {
  const game = findGame((await params).gameId);
  if (!game) {
    notFound();
  }
  const Game = COMPONENTS[game.id];

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto flex max-w-2xl flex-col gap-5">
        <header className="fade-in-up">
          <p className="text-sm">
            <Link href="/jeux" className="link-button text-sm!">
              ← Mini-jeux
            </Link>
          </p>
          <h1 className="mt-2 text-2xl! text-[var(--ink)]">
            <span aria-hidden="true">{game.icon}</span> {game.title}
          </h1>
        </header>
        <Game />
        {/* Ordinateur : les autres jeux sous la partie (la page restait vide). */}
        <section className="mt-6 max-md:hidden" aria-labelledby="autres-jeux">
          <h2 id="autres-jeux" className="mb-3 text-lg font-bold text-[var(--ink)]">
            Autres jeux
          </h2>
          <ul className="grid grid-cols-3 gap-3">
            {GAMES.filter((other) => other.id !== game.id).map((other) => (
              <li key={other.id}>
                <Link
                  href={`/jeux/${other.id}`}
                  className="token-card mb-0! flex h-full items-center gap-3 transition hover:border-[var(--accent)]"
                >
                  <span className="text-2xl" aria-hidden="true">
                    {other.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-[var(--ink)]">{other.title}</span>
                    <span className="block text-xs text-[var(--accent-dark)]">{other.skill}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        {game.id === "repliques" ? (
          <p className="text-sm max-md:hidden">
            <Link href="/repliques-anime" className="link-button text-sm!">
              Toutes les répliques expliquées mot à mot →
            </Link>
          </p>
        ) : null}
      </div>
    </main>
  );
}
