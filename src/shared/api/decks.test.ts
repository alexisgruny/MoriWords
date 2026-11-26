import { describe, expect, it } from "vitest";

import { createdDeckResponseSchema, deckListResponseSchema, dueCardsResponseSchema } from "./decks";

// Formes réelles des réponses (GET /api/decks avec select, POST avec cards: true).
const listed = {
  id: "d1",
  name: "Mon deck japonais",
  description: null,
  officialId: null,
  userId: "u1",
  createdAt: "2026-11-01T10:00:00.000Z",
  cards: [
    { id: "c1", lemma: "食べる", reading: "たべる", meaning: "manger", dueAt: "2026-11-02T10:00:00.000Z" },
    { id: "c2", lemma: "がくせい", reading: null, meaning: null, dueAt: null, written: "学生" },
  ],
};

describe("schémas des decks", () => {
  it("accepte la liste renvoyée par GET /api/decks, champs en plus compris", () => {
    const parsed = deckListResponseSchema.parse({ decks: [listed] });
    expect(parsed.decks[0]).toEqual(listed);
  });

  it("accepte le deck créé (cartes complètes, liste vide)", () => {
    const created = { id: "d2", name: "N5", description: null, userId: "u1", cards: [] };
    expect(createdDeckResponseSchema.parse({ deck: created }).deck).toEqual(created);
  });

  it("accepte une carte avec les champs SM-2 et sans champs facultatifs", () => {
    const card = { id: "c3", lemma: "水", repetitions: 2, _count: { reviewLogs: 3 } };
    expect(() => deckListResponseSchema.parse({ decks: [{ ...listed, cards: [card] }] })).not.toThrow();
  });

  it("refuse une réponse sans decks, ou un deck sans id, nom ou cartes", () => {
    expect(deckListResponseSchema.safeParse({}).success).toBe(false);
    expect(deckListResponseSchema.safeParse({ decks: [{ ...listed, id: 1 }] }).success).toBe(false);
    expect(deckListResponseSchema.safeParse({ decks: [{ id: "d1", cards: [] }] }).success).toBe(false);
    expect(createdDeckResponseSchema.safeParse({ deck: { id: "d1", name: "N5" } }).success).toBe(false);
  });
});

describe("schéma des cartes dues", () => {
  // Forme réelle de GET /api/decks/due (carte Prisma + deck, written, lures, context).
  const due = {
    id: "c1",
    deckId: "d1",
    deck: { id: "d1", name: "N5", officialId: null },
    lemma: "食べる",
    reading: "たべる",
    meaning: "manger",
    repetitions: 0,
    interval: 0,
    easeFactor: 2.5,
    dueAt: "2026-11-02T10:00:00.000Z",
    createdAt: "2026-11-01T10:00:00.000Z",
    _count: { reviewLogs: 0 },
    written: null,
    lures: ["boire", "voir"],
    context: { ja: "ご飯を食べる。", fr: "Manger du riz.", surface: "食べる" },
  };

  it("accepte la réponse de /api/decks/due, champs en plus compris", () => {
    const parsed = dueCardsResponseSchema.parse({ cards: [due], newLeft: 5, distractors: ["eau"] });
    expect(parsed.cards[0]).toEqual(due);
    expect(parsed.distractors).toEqual(["eau"]);
  });

  it("accepte une carte sans contexte ni pièges, et une réponse sans distractors", () => {
    const { lures, context, ...bare } = due;
    void lures;
    void context;
    expect(dueCardsResponseSchema.parse({ cards: [{ ...bare, context: null }] }).distractors).toBeUndefined();
  });

  it("refuse une carte sans état SM-2 ou sans deck", () => {
    const { repetitions, ...noRepetitions } = due;
    void repetitions;
    expect(dueCardsResponseSchema.safeParse({ cards: [noRepetitions] }).success).toBe(false);
    expect(dueCardsResponseSchema.safeParse({ cards: [{ ...due, deck: null }] }).success).toBe(false);
  });
});
