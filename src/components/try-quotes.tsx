import Link from "next/link";

import { ANIME_QUOTES } from "@/lib/games/anime-quotes";

// Répliques proposées quand il n'y a encore rien à afficher : un clic lance
// leur analyse (liste fixe, pour un rendu identique serveur / navigateur).
const SUGGESTED = ["kaizoku-ou-ni-ore-wa-naru", "omae-wa-mou-shindeiru", "shinjitsu-wa-itsumo-hitotsu"];

export function TryQuotes() {
  const quotes = ANIME_QUOTES.filter((quote) => SUGGESTED.includes(quote.slug));
  return (
    <div className="mt-3 flex flex-col items-center gap-1.5 sm:mt-4 sm:gap-2">
      <p className="text-sm text-[var(--muted)]">Essaie avec une réplique culte&nbsp;:</p>
      <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
        {quotes.map((quote) => (
          <Link
            key={quote.slug}
            href={`/?texte=${encodeURIComponent(quote.ja)}`}
            className="secondary-button text-sm!"
            lang="ja"
          >
            {quote.ja}
          </Link>
        ))}
      </div>
    </div>
  );
}
