// Vraie DB Postgres : choix « Je connais / À revoir » et ajout de kanji en lot.
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

const { testUser } = vi.hoisted(() => ({ testUser: { id: "", email: "" } }));

vi.mock("@/lib/auth/session", () => ({ requireUser: async () => testUser }));

import { POST as bulkAdd } from "@/app/api/decks/[deckId]/cards/bulk/route";
import { PUT as putMark } from "@/app/api/kanji-marks/route";
import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";
import { getMastery } from "@/lib/grammar/mastery";

let otherUserId = "";
let deckId = "";
let otherDeckId = "";

const mark = (body: unknown) =>
  putMark(new Request("http://localhost/api/kanji-marks", { method: "PUT", body: JSON.stringify(body) }));
const add = (target: string, body: unknown) =>
  bulkAdd(
    new Request(`http://localhost/api/decks/${target}/cards/bulk`, { method: "POST", body: JSON.stringify(body) }),
    {
      params: Promise.resolve({ deckId: target }),
    },
  );

beforeAll(async () => {
  Object.assign(testUser, await createTestUser("kanji-marks"));
  otherUserId = (await createTestUser("kanji-marks-other")).id;
  deckId = (await prisma.deck.create({ data: { userId: testUser.id, name: "Deck jetable" } })).id;
  otherDeckId = (await prisma.deck.create({ data: { userId: otherUserId, name: "Deck d'un autre" } })).id;
});

afterAll(async () => {
  await deleteTestUser(testUser.id);
  await deleteTestUser(otherUserId);
  await prisma.$disconnect();
});

describe("PUT /api/kanji-marks", () => {
  it("refuses an unknown kanji or mark", async () => {
    expect((await mark({ kanji: "x", mark: "known" })).status).toBe(400);
    expect((await mark({ kanji: "食", mark: "maybe" })).status).toBe(400);
  });

  it("stores the choice, overrides it, then gives the colour back to the exercises", async () => {
    await prisma.exerciseAttempt.create({
      data: { userId: testUser.id, source: "kanji", focus: "食", correct: false },
    });

    expect((await mark({ kanji: "食", mark: "known" })).status).toBe(200);
    expect((await mark({ kanji: "水", mark: "unknown" })).status).toBe(200);
    expect(await getMastery(testUser.id, "kanji")).toEqual({
      食: { total: 1, correct: 0, mark: "known" },
      水: { total: 0, correct: 0, mark: "unknown" },
    });

    await mark({ kanji: "食", mark: "unknown" });
    expect((await getMastery(testUser.id, "kanji")).食.mark).toBe("unknown");

    await mark({ kanji: "食", mark: null });
    await mark({ kanji: "水", mark: null });
    expect(await getMastery(testUser.id, "kanji")).toEqual({ 食: { total: 1, correct: 0 } });
  });

  it("does not leak into other kinds or other accounts", async () => {
    await mark({ kanji: "山", mark: "known" });
    expect(await getMastery(testUser.id, "kana")).toEqual({});
    expect(await getMastery(otherUserId, "kanji")).toEqual({});
  });
});

describe("POST /api/decks/[deckId]/cards/bulk", () => {
  it("adds the cards without touching those already in the deck", async () => {
    const existing = await prisma.card.create({ data: { deckId, lemma: "猫", meaning: "mon sens", repetitions: 4 } });

    const response = await add(deckId, {
      cards: [
        { lemma: "猫", reading: "ねこ", meaning: "chat" },
        { lemma: "犬", reading: "いぬ", meaning: "chien" },
        { lemma: "ねこ", reading: null, meaning: "chat" },
      ],
    });
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ added: 2 });

    const kept = await prisma.card.findUniqueOrThrow({ where: { id: existing.id } });
    expect(kept.meaning).toBe("mon sens");
    expect(kept.repetitions).toBe(4);
    expect(await prisma.card.count({ where: { deckId } })).toBe(3);
  });

  it("refuses an invalid list and the deck of another account", async () => {
    expect((await add(deckId, { cards: [] })).status).toBe(400);
    expect((await add(deckId, { cards: [{ lemma: "猫" }] })).status).toBe(400);
    const tooMany = Array.from({ length: 101 }, (_, index) => ({ lemma: `語${index}`, meaning: "mot" }));
    expect((await add(deckId, { cards: tooMany })).status).toBe(400);

    expect((await add(otherDeckId, { cards: [{ lemma: "猫", meaning: "chat" }] })).status).toBe(404);
    expect(await prisma.card.count({ where: { deckId: otherDeckId } })).toBe(0);
  });
});
