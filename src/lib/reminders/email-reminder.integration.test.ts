// Vraie DB Postgres : qui reçoit le rappel quotidien, comptes jetables.
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";
import { findReminderTargets, isValidReminderToken, reminderToken } from "./email-reminder";

const DAY_MS = 24 * 60 * 60 * 1000;
let reader = { id: "", email: "" };
let silent = { id: "", email: "" };
let cardId = "";

beforeAll(async () => {
  reader = await createTestUser("rappel-a");
  silent = await createTestUser("rappel-b");
  await prisma.user.update({ where: { id: reader.id }, data: { dailyReminder: true, emailVerified: true } });
  await prisma.user.update({ where: { id: silent.id }, data: { dailyReminder: false, emailVerified: true } });
  for (const user of [reader, silent]) {
    const deck = await prisma.deck.create({ data: { userId: user.id, name: "Deck jetable" } });
    const card = await prisma.card.create({
      data: {
        deckId: deck.id,
        lemma: "既知",
        meaning: "connu",
        repetitions: 1,
        interval: 1,
        dueAt: new Date(Date.now() - 1000),
      },
    });
    await prisma.reviewLog.create({
      data: {
        cardId: card.id,
        quality: 4,
        interval: 1,
        easeFactor: 2.5,
        repetitions: 1,
        reviewedAt: new Date(Date.now() - 2 * DAY_MS),
      },
    });
    if (user === reader) cardId = card.id;
  }
});

afterAll(async () => {
  await deleteTestUser(reader.id);
  await deleteTestUser(silent.id);
  await prisma.$disconnect();
});

describe("rappel quotidien par e-mail", () => {
  it("reminds only the accounts that asked for it, with cards waiting", async () => {
    const targets = (await findReminderTargets(new Date(), 10_000)).filter((target) =>
      [reader.id, silent.id].includes(target.userId),
    );
    expect(targets).toEqual([expect.objectContaining({ userId: reader.id, dueCards: 1 })]);
  });

  it("stays quiet once the account has reviewed today", async () => {
    await prisma.reviewLog.create({
      data: { cardId, quality: 4, interval: 3, easeFactor: 2.5, repetitions: 2, reviewedAt: new Date() },
    });
    const targets = await findReminderTargets(new Date(), 10_000);
    expect(targets.some((target) => target.userId === reader.id)).toBe(false);
  });

  it("signs the unsubscribe link for one account only", () => {
    const token = reminderToken(reader.id, "secret");
    expect(isValidReminderToken(reader.id, token, "secret")).toBe(true);
    expect(isValidReminderToken(silent.id, token, "secret")).toBe(false);
    expect(isValidReminderToken(reader.id, token, "")).toBe(false);
  });
});
