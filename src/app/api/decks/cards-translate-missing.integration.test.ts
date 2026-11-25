// Vraie DB Postgres, mais translateText est mocké : aucun appel réel à Anthropic.
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const { testUser } = vi.hoisted(() => ({ testUser: { id: "", email: "" } }));

vi.mock("@/lib/auth/session", () => ({ requireUser: async () => testUser }));

const { translateTextMock } = vi.hoisted(() => ({ translateTextMock: vi.fn() }));

vi.mock("@/lib/translation/translate", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/translation/translate")>();
  return { ...actual, translateText: translateTextMock };
});

import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";
import { POST as translateMissing } from "@/app/api/decks/[deckId]/cards/translate-missing/route";
import { POST as translateMissingAll } from "@/app/api/decks/translate-missing/route";

const deckIdsToCleanUp: string[] = [];

async function createDeckWithCards(cards: Array<{ lemma: string; meaning: string | null }>) {
  const deck = await prisma.deck.create({
    data: { userId: testUser.id, name: `Translate-missing test deck ${Date.now()}` },
  });
  deckIdsToCleanUp.push(deck.id);

  for (const card of cards) {
    await prisma.card.create({
      data: { deckId: deck.id, lemma: card.lemma, meaning: card.meaning, sourceLanguage: "ja", targetLanguage: "fr" },
    });
  }

  return deck.id;
}

function callRoute(deckId: string, body?: unknown) {
  return translateMissing(
    new Request(`http://localhost/api/decks/${deckId}/cards/translate-missing`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body ?? {}),
    }),
    { params: Promise.resolve({ deckId }) },
  );
}

async function meaningsByLemma(deckId: string) {
  const cards = await prisma.card.findMany({ where: { deckId } });
  return Object.fromEntries(cards.map((card) => [card.lemma, card.meaning]));
}

beforeEach(() => {
  translateTextMock.mockReset();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

beforeAll(async () => {
  Object.assign(testUser, await createTestUser("translate-missing"));
});

afterAll(async () => {
  await deleteTestUser(testUser.id);
  await prisma.deck.deleteMany({ where: { id: { in: deckIdsToCleanUp } } });
  await prisma.$disconnect();
});

describe("POST /api/decks/[deckId]/cards/translate-missing", () => {
  it("translates only cards without a meaning and never touches existing ones", async () => {
    translateTextMock.mockImplementation(async (text: string) => ({
      translation: `trad-${text}`,
      explanation: "x",
      difficulty: "N5",
    }));
    const deckId = await createDeckWithCards([
      { lemma: "食べる", meaning: null },
      { lemma: "飲む", meaning: "" },
      { lemma: "見る", meaning: "regarder" },
    ]);

    const response = await callRoute(deckId);
    const body = (await response.json()) as { translated: number; failedIds: string[]; remaining: number };

    expect(response.status).toBe(200);
    expect(body).toMatchObject({ translated: 2, failedIds: [], remaining: 0 });
    expect(await meaningsByLemma(deckId)).toEqual({
      食べる: "trad-食べる",
      飲む: "trad-飲む",
      見る: "regarder",
    });
    expect(translateTextMock).not.toHaveBeenCalledWith("見る", expect.anything(), expect.anything());
  });

  it("reports failed cards and skips them when they are passed back in excludeIds", async () => {
    translateTextMock.mockImplementation(async (text: string) => {
      if (text === "難しい") {
        throw new Error("service down");
      }
      return { translation: `trad-${text}`, explanation: "x", difficulty: "N5" };
    });
    const deckId = await createDeckWithCards([
      { lemma: "難しい", meaning: null },
      { lemma: "簡単", meaning: null },
    ]);

    const first = (await (await callRoute(deckId)).json()) as {
      translated: number;
      failedIds: string[];
      remaining: number;
    };

    expect(first.translated).toBe(1);
    expect(first.failedIds).toHaveLength(1);
    expect(first.remaining).toBe(0);
    expect((await meaningsByLemma(deckId))["難しい"]).toBeNull();

    translateTextMock.mockClear();
    const second = (await (await callRoute(deckId, { excludeIds: first.failedIds })).json()) as {
      translated: number;
    };

    expect(second.translated).toBe(0);
    expect(translateTextMock).not.toHaveBeenCalled();
  });

  it("works through a large deck in batches, reporting how many remain", async () => {
    translateTextMock.mockImplementation(async (text: string) => ({
      translation: `trad-${text}`,
      explanation: "x",
      difficulty: "N5",
    }));
    const deckId = await createDeckWithCards(
      Array.from({ length: 13 }, (_, index) => ({ lemma: `語${index}`, meaning: null })),
    );

    const first = (await (await callRoute(deckId)).json()) as { translated: number; remaining: number };
    expect(first.translated).toBe(10);
    expect(first.remaining).toBe(3);

    const second = (await (await callRoute(deckId)).json()) as { translated: number; remaining: number };
    expect(second.translated).toBe(3);
    expect(second.remaining).toBe(0);
  });

  it("returns 404 for an unknown deck", async () => {
    const response = await callRoute("does-not-exist");
    expect(response.status).toBe(404);
  });
});

describe("POST /api/decks/translate-missing (tous les decks)", () => {
  function callAllDecks(body?: unknown) {
    return translateMissingAll(
      new Request("http://localhost/api/decks/translate-missing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body ?? {}),
      }),
    );
  }

  it("translates the user's own decks but leaves official decks and other accounts alone", async () => {
    translateTextMock.mockImplementation(async (text: string) => ({
      translation: `trad-${text}`,
      explanation: "x",
      difficulty: "N5",
    }));
    const firstDeckId = await createDeckWithCards([{ lemma: "全部一", meaning: null }]);
    const secondDeckId = await createDeckWithCards([{ lemma: "全部二", meaning: "" }]);

    const official = await prisma.deck.create({
      data: { userId: testUser.id, name: "Official translate-missing test", officialId: `test-official-${Date.now()}` },
    });
    deckIdsToCleanUp.push(official.id);
    await prisma.card.create({
      data: { deckId: official.id, lemma: "全部公式", meaning: null, sourceLanguage: "ja", targetLanguage: "fr" },
    });

    const otherUser = await createTestUser("translate-missing-other");
    const otherDeck = await prisma.deck.create({ data: { userId: otherUser.id, name: "Other user deck" } });
    deckIdsToCleanUp.push(otherDeck.id);
    await prisma.card.create({
      data: { deckId: otherDeck.id, lemma: "全部他人", meaning: null, sourceLanguage: "ja", targetLanguage: "fr" },
    });

    try {
      const response = await callAllDecks();
      const body = (await response.json()) as { translated: number; remaining: number };

      expect(response.status).toBe(200);
      expect(body.remaining).toBe(0);
      expect(await meaningsByLemma(firstDeckId)).toEqual({ 全部一: "trad-全部一" });
      expect(await meaningsByLemma(secondDeckId)).toEqual({ 全部二: "trad-全部二" });
      expect(await meaningsByLemma(official.id)).toEqual({ 全部公式: null });
      expect(await meaningsByLemma(otherDeck.id)).toEqual({ 全部他人: null });
    } finally {
      await prisma.deck.delete({ where: { id: otherDeck.id } });
      await deleteTestUser(otherUser.id);
    }
    // Plusieurs comptes et decks : plus lent quand toute la suite tourne en parallèle.
  }, 20_000);
});
