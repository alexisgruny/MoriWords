// Vraie DB Postgres : quota de nouveaux mots du jour, compte jetable.
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

const { testUser } = vi.hoisted(() => ({ testUser: { id: "", email: "" } }));

vi.mock("@/lib/auth/session", () => ({ requireUser: async () => testUser }));

import { GET as getPreferences, PATCH } from "@/app/api/account/preferences/route";
import { GET } from "@/app/api/decks/due/route";
import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";
import { NEW_CARDS_PER_DAY } from "./new-cards";
import { newCardsLeftToday } from "./new-cards-server";

const DAY_MS = 24 * 60 * 60 * 1000;
let deckId = "";

beforeAll(async () => {
  Object.assign(testUser, await createTestUser("new-cards"));
  const deck = await prisma.deck.create({ data: { userId: testUser.id, name: "Deck jetable" } });
  deckId = deck.id;
  const now = Date.now();
  // 15 mots jamais révisés, et un mot déjà vu (révisé hier) qui est dû.
  await prisma.card.createMany({
    data: Array.from({ length: 15 }, (_, index) => ({
      deckId,
      lemma: `新${index}`,
      meaning: `sens ${index}`,
      dueAt: new Date(now - DAY_MS),
    })),
  });
  const seen = await prisma.card.create({
    data: { deckId, lemma: "既知", meaning: "connu", repetitions: 1, interval: 1, dueAt: new Date(now - 1000) },
  });
  await prisma.reviewLog.create({
    data: {
      cardId: seen.id,
      quality: 4,
      interval: 1,
      easeFactor: 2.5,
      repetitions: 1,
      reviewedAt: new Date(now - DAY_MS),
    },
  });
});

afterAll(async () => {
  await deleteTestUser(testUser.id);
  await prisma.$disconnect();
});

async function due() {
  const response = await GET(new Request("http://localhost/api/decks/due"));
  return (await response.json()) as { cards: { lemma: string }[]; newLeft: number; distractors: string[] };
}

describe("quota de nouveaux mots", () => {
  it("serves every card already seen and only the daily quota of new ones", async () => {
    const data = await due();
    expect(data.newLeft).toBe(NEW_CARDS_PER_DAY);
    expect(data.cards.filter((card) => card.lemma.startsWith("新"))).toHaveLength(NEW_CARDS_PER_DAY);
    expect(data.cards.some((card) => card.lemma === "既知")).toBe(true);
    expect(data.distractors.length).toBeGreaterThanOrEqual(3);
  });

  it("counts the words reviewed for the first time today", async () => {
    const fresh = await prisma.card.findMany({ where: { deckId, lemma: { startsWith: "新" } }, take: 3 });
    await prisma.reviewLog.createMany({
      data: fresh.map((card) => ({
        cardId: card.id,
        quality: 4,
        interval: 1,
        easeFactor: 2.5,
        repetitions: 1,
        reviewedAt: new Date(),
      })),
    });
    // Un mot déjà vu avant aujourd'hui ne compte pas, même révisé aujourd'hui.
    const seen = await prisma.card.findFirstOrThrow({ where: { deckId, lemma: "既知" } });
    await prisma.reviewLog.create({
      data: { cardId: seen.id, quality: 4, interval: 3, easeFactor: 2.5, repetitions: 2, reviewedAt: new Date() },
    });

    expect(await newCardsLeftToday(testUser.id)).toBe(NEW_CARDS_PER_DAY - 3);
  });

  it("follows the limit chosen on the account page, among the allowed values", async () => {
    const patch = (body: unknown) =>
      PATCH(new Request("http://localhost/api/account/preferences", { method: "PATCH", body: JSON.stringify(body) }));
    expect((await patch({ newCardsPerDay: 7 })).status).toBe(400);
    expect((await patch({ newCardsPerDay: "20" })).status).toBe(400);
    expect((await patch({ newCardsPerDay: 5 })).status).toBe(200);
    expect(await (await getPreferences(new Request("http://localhost/api/account/preferences"))).json()).toEqual({
      newCardsPerDay: 5,
      dailyReminder: false,
    });
    // 3 mots déjà découverts aujourd'hui : il en reste 2.
    expect(await newCardsLeftToday(testUser.id)).toBe(2);
    expect((await patch({ newCardsPerDay: 20 })).status).toBe(200);
    expect(await newCardsLeftToday(testUser.id)).toBe(17);
  });

  it("saves the daily e-mail reminder choice, and refuses anything else", async () => {
    const patch = (body: unknown) =>
      PATCH(new Request("http://localhost/api/account/preferences", { method: "PATCH", body: JSON.stringify(body) }));
    expect((await patch({ dailyReminder: "oui" })).status).toBe(400);
    expect((await patch({})).status).toBe(400);
    expect(await (await patch({ dailyReminder: true })).json()).toMatchObject({ dailyReminder: true });
    expect((await prisma.user.findUniqueOrThrow({ where: { id: testUser.id } })).dailyReminder).toBe(true);
  });
});
