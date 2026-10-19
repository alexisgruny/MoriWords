import { ANIME_QUOTES, type AnimeQuote } from "@/lib/games/anime-quotes";

// Réplique d'anime proposée comme texte à analyser : tirée des répliques
// écrites et vérifiées à la main (jeu « Répliques cultes »), sans appel à
// Claude. Les répliques générées étaient parfois inventées, ou en anglais.
// Leur traduction est connue d'avance (local-sentences.ts) : l'analyse est
// gratuite elle aussi.
// seen : répliques déjà proposées au compte ; une fois toutes vues, on
// reprend parmi toutes.
export function pickAnimeQuote(seen: string[], random: () => number = Math.random): AnimeQuote {
  const fresh = ANIME_QUOTES.filter((quote) => !seen.includes(quote.ja));
  const pool = fresh.length > 0 ? fresh : ANIME_QUOTES;
  return pool[Math.floor(random() * pool.length)];
}
