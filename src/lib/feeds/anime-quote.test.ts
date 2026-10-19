import { describe, expect, it } from "vitest";

import { ANIME_QUOTES } from "@/lib/games/anime-quotes";
import { pickAnimeQuote } from "./anime-quote";

describe("pickAnimeQuote", () => {
  it("offers a hand-written quote the account has not seen yet", () => {
    const seen = ANIME_QUOTES.slice(1).map((quote) => quote.ja);
    expect(pickAnimeQuote(seen, () => 0.99)).toBe(ANIME_QUOTES[0]);
  });

  it("starts over among every quote once all have been seen", () => {
    const seen = ANIME_QUOTES.map((quote) => quote.ja);
    expect(ANIME_QUOTES).toContain(pickAnimeQuote(seen, () => 0.5));
  });
});
