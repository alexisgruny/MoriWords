// Vraie DB Postgres : copie d'un deck officiel suivie avant un changement du
// contenu officiel (doublon kana retiré), compte jetable.
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

const { testUser } = vi.hoisted(() => ({ testUser: { id: "", email: "" } }));

vi.mock("@/lib/auth/session", () => ({ requireUser: async () => testUser }));

import { GET as getDeck } from "@/app/api/decks/[deckId]/route";
import { GET as getDue } from "@/app/api/decks/due/route";
import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";

let deckId = "";

beforeAll(async () => {
  Object.assign(testUser, await createTestUser("official-sync"));
  const deck = await prisma.deck.create({ data: { userId: testUser.id, name: "JLPT N5", officialId: "jlpt-n5" } });
  deckId = deck.id;
  const past = new Date(Date.now() - 60_000);
  await prisma.card.createMany({
    data: [
      { deckId, lemma: "友達", reading: "ともだち", meaning: "ami", dueAt: past },
      // Ancienne carte : doublon en kana, retiré du deck officiel depuis.
      { deckId, lemma: "ともだち", meaning: "ami", dueAt: past },
    ],
  });
});

afterAll(async () => {
  await deleteTestUser(testUser.id);
  await prisma.$disconnect();
});

describe("copie d'un deck officiel", () => {
  it("leaves the outdated card out of the review queue", async () => {
    const data = (await (await getDue(new Request("http://localhost/api/decks/due"))).json()) as {
      cards: { lemma: string }[];
    };
    expect(data.cards.map((card) => card.lemma)).toContain("友達");
    expect(data.cards.map((card) => card.lemma)).not.toContain("ともだち");
  });

  it("removes the outdated card when the deck is opened", async () => {
    const response = await getDeck(new Request(`http://localhost/api/decks/${deckId}`), {
      params: Promise.resolve({ deckId }),
    });
    const data = (await response.json()) as { deck: { cards: { lemma: string }[] } };
    expect(data.deck.cards.map((card) => card.lemma)).toEqual(["友達"]);
    expect(await prisma.card.count({ where: { deckId, lemma: "ともだち" } })).toBe(0);
  });
});
