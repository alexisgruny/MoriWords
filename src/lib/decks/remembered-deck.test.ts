import { afterEach, describe, expect, it, vi } from "vitest";

import { KANJI_DECK_KEY, WORDS_DECK_KEY, rememberDeck, rememberedDeck } from "./remembered-deck";

function stubStorage(storage: Partial<Storage>) {
  vi.stubGlobal("window", { localStorage: storage });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("remembered-deck", () => {
  it("garde les clés déjà enregistrées dans les navigateurs", () => {
    expect(KANJI_DECK_KEY).toBe("moriwords-kanji-deck");
    expect(WORDS_DECK_KEY).toBe("moriwords-words-deck");
  });

  it("relit le deck enregistré sous sa clé", () => {
    const values = new Map<string, string>();
    stubStorage({
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => void values.set(key, value),
    });
    expect(rememberedDeck(KANJI_DECK_KEY)).toBeNull();
    rememberDeck(KANJI_DECK_KEY, "deck-1");
    expect(rememberedDeck(KANJI_DECK_KEY)).toBe("deck-1");
    expect(rememberedDeck(WORDS_DECK_KEY)).toBeNull();
  });

  it("ne lève rien quand le stockage est indisponible", () => {
    stubStorage({
      getItem: () => {
        throw new Error("bloqué");
      },
      setItem: () => {
        throw new Error("bloqué");
      },
    });
    expect(rememberedDeck(KANJI_DECK_KEY)).toBeNull();
    expect(() => rememberDeck(KANJI_DECK_KEY, "deck-1")).not.toThrow();
  });
});
