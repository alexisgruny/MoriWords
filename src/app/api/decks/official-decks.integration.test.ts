// Vraie DB Postgres : suivre un deck officiel crée une copie liée, sans
// doublon au second appel ; son contenu ne se modifie pas, mais se révise.
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

const { testUser } = vi.hoisted(() => ({ testUser: { id: "", email: "" } }));

vi.mock("@/lib/auth/session", () => ({ requireUser: async () => testUser }));

import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";
import { findOfficialDeck, officialDeckCards } from "@/lib/decks/official-decks";
import { GET as listDecks } from "@/app/api/decks/route";
import { DELETE as deleteDeck, PATCH as patchDeck } from "@/app/api/decks/[deckId]/route";
import { POST as addCard } from "@/app/api/decks/[deckId]/cards/route";
import { DELETE as deleteCard, PATCH as patchCard } from "@/app/api/decks/[deckId]/cards/[cardId]/route";
import { POST as reviewCard } from "@/app/api/decks/[deckId]/cards/[cardId]/review/route";
import { POST as followDeck } from "@/app/api/decks/officiels/[officialId]/route";
import { jsonRequest } from "./test-helpers";

const follow = (officialId: string) =>
  followDeck(new Request("http://localhost", { method: "POST" }), { params: Promise.resolve({ officialId }) });

beforeAll(async () => {
  Object.assign(testUser, await createTestUser("official-decks"));
});

afterAll(async () => {
  await deleteTestUser(testUser.id);
  await prisma.$disconnect();
});

describe("decks officiels JLPT", () => {
  it("creates one linked copy with every card, and keeps progress when followed again", async () => {
    const expected = officialDeckCards(findOfficialDeck("jlpt-n5")!).length;
    const first = await follow("jlpt-n5");
    expect(first.status).toBe(200);
    const { deckId } = (await first.json()) as { deckId: string };
    expect(await prisma.card.count({ where: { deckId } })).toBe(expected);

    const card = await prisma.card.findFirstOrThrow({ where: { deckId } });
    const review = await reviewCard(jsonRequest("http://localhost", { quality: 5 }), {
      params: Promise.resolve({ deckId, cardId: card.id }),
    });
    expect(review.status).toBe(200);

    const second = (await (await follow("jlpt-n5")).json()) as { deckId: string };
    expect(second.deckId).toBe(deckId);
    expect(await prisma.card.count({ where: { deckId } })).toBe(expected);
    expect((await prisma.card.findUniqueOrThrow({ where: { id: card.id } })).repetitions).toBe(1);
  });

  it("refuses any change to its content, and hides it from the deck pickers", async () => {
    const { deckId } = (await (await follow("jlpt-n4")).json()) as { deckId: string };
    const card = await prisma.card.findFirstOrThrow({ where: { deckId } });
    const deckParams = { params: Promise.resolve({ deckId }) };
    const cardParams = { params: Promise.resolve({ deckId, cardId: card.id }) };

    expect((await addCard(jsonRequest("http://localhost", { lemma: "猫", meaning: "chat" }), deckParams)).status).toBe(
      403,
    );
    expect((await patchCard(jsonRequest("http://localhost", { meaning: "autre" }, "PATCH"), cardParams)).status).toBe(
      403,
    );
    expect((await deleteCard(new Request("http://localhost", { method: "DELETE" }), cardParams)).status).toBe(403);
    expect((await patchDeck(jsonRequest("http://localhost", { name: "Mon deck" }, "PATCH"), deckParams)).status).toBe(
      403,
    );

    const editable = (await (await listDecks(new Request("http://localhost/api/decks?editable=1"))).json()) as {
      decks: Array<{ id: string }>;
    };
    expect(editable.decks.map((deck) => deck.id)).not.toContain(deckId);

    // Ne plus suivre le deck reste possible.
    expect((await deleteDeck(new Request("http://localhost", { method: "DELETE" }), deckParams)).status).toBe(200);
  });

  it("answers 404 for an unknown official deck", async () => {
    expect((await follow("jlpt-n9")).status).toBe(404);
  });
});
