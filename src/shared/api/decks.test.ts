import { describe, expect, it } from "vitest";

import { createdDeckResponseSchema, deckListResponseSchema } from "./decks";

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
