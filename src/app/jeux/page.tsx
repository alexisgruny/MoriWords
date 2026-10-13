import type { Metadata } from "next";
import Link from "next/link";

import { AchievementsPanel } from "@/components/achievements-panel";
import { GAMES } from "@/lib/games/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Mini-jeux pour apprendre le japonais · MoriWords",
  path: "/jeux",
  description: "Des mini-jeux gratuits pour réviser le vocabulaire japonais N5 et N4\u00A0: memory, contre la montre, particules, shiritori, mots croisés, titres et répliques d'animes.",
});

export default function GamesPage() {
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:gap-6">
        <header className="fade-in-up">
          <p className="eyebrow mb-1 max-md:hidden">Pour s&apos;amuser</p>
          <h1 className="text-[var(--ink)]">Mini-jeux</h1>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)] sm:mt-3">
            Des parties courtes pour réviser le vocabulaire et les particules du N5. Pas besoin de compte&nbsp;: tes records restent
            sur cet appareil. Memory et Contre la montre proposent aussi les mots N4 et, avec un compte, ceux de tes decks.
          </p>
        </header>
        {/* Téléphone : tuiles sur deux colonnes, pour voir tous les jeux d'un coup. */}
        <ul className="grid grid-cols-2 gap-3">
          {GAMES.map((game) => (
            <li key={game.id}>
              <Link
                href={`/jeux/${game.id}`}
                className="panel flex h-full items-start gap-3 transition hover:border-[var(--ink)] max-md:flex-col max-md:gap-1 max-md:px-3! max-md:py-3!"
              >
                <span className="text-3xl" aria-hidden="true">
                  {game.icon}
                </span>
                <span className="flex flex-col">
                  <span className="text-lg font-bold text-[var(--ink)] max-md:text-base max-md:leading-tight">{game.title}</span>
                  <span className="text-xs font-semibold text-[var(--accent)]">{game.skill}</span>
                  <span className="mt-1 text-sm text-[var(--muted)] max-md:hidden">{game.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <AchievementsPanel compact />
      </div>
    </main>
  );
}
