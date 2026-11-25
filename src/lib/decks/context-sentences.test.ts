import { describe, expect, it } from "vitest";

import CONTEXT from "@/lib/decks/data/context-sentences.json";
import { contextSentenceFor } from "./context-sentences";

describe("phrases de contexte des cartes", () => {
  it("finds a translated sentence using the word, even conjugated or written in kanji", () => {
    expect(contextSentenceFor("学校")).toMatchObject({ surface: "学校", fr: expect.any(String) });
    const verb = contextSentenceFor("食べる");
    expect(verb?.ja).toContain(verb?.surface);
    // わたし, noté en kana, retrouvé par son écriture 私.
    expect(contextSentenceFor("わたし", "私")?.ja).toContain("私");
    expect(contextSentenceFor("鬱蒼")).toBeNull();
  });

  it("keeps an index whose highlighted words are really in their sentences", () => {
    const data = CONTEXT as unknown as {
      sentences: Array<[string, string]>;
      index: Record<string, Array<[number, string]>>;
    };
    for (const entries of Object.values(data.index)) {
      for (const [position, surface] of entries) expect(data.sentences[position][0]).toContain(surface);
    }
  });
});
