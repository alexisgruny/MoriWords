// Vraie DB Postgres : première action et visites d'un compte jetable.
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";
import { loadSignupInputs } from "./signup-stats";

let active = { id: "", email: "" };
let idle = { id: "", email: "" };

beforeAll(async () => {
  active = await createTestUser("signup-active");
  idle = await createTestUser("signup-idle");
  const deck = await prisma.deck.create({ data: { name: "Deck jetable", userId: active.id } });
  await prisma.card.createMany({
    data: [
      { deckId: deck.id, lemma: "猫", createdAt: new Date("2026-10-10T10:00:00Z") },
      { deckId: deck.id, lemma: "犬", createdAt: new Date("2026-10-10T09:00:00Z") },
    ],
  });
  await prisma.lessonProgress.create({
    data: { userId: active.id, lessonId: "test-lesson", completedAt: new Date("2026-10-11T09:00:00Z") },
  });
  await prisma.platformVisit.createMany({
    data: [
      { userId: active.id, platform: "desktop", day: "2026-10-10" },
      { userId: active.id, platform: "mobile", day: "2026-10-18" },
    ],
  });
});

afterAll(async () => {
  await deleteTestUser(active.id);
  await deleteTestUser(idle.id);
  await prisma.$disconnect();
});

describe("loadSignupInputs", () => {
  it("finds each account's earliest action and its visit days", async () => {
    const createdAt = new Date("2026-10-10T08:00:00Z");
    const inputs = await loadSignupInputs([
      { id: active.id, createdAt },
      { id: idle.id, createdAt },
    ]);

    const activeInput = inputs.find((input) => input.id === active.id);
    expect(activeInput?.firstActionAt?.toISOString()).toBe("2026-10-10T09:00:00.000Z");
    expect(activeInput?.visitDays.sort()).toEqual(["2026-10-10", "2026-10-18"]);
    expect(inputs.find((input) => input.id === idle.id)).toEqual({
      id: idle.id,
      createdAt,
      firstActionAt: null,
      visitDays: [],
    });
  });
});
