// Vraie DB Postgres : avis d'un compte jetable, et effacement avec le compte.
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";
import { listRecentFeedback, saveFeedback, setFeedbackHandled } from "./feedback";

let userId = "";
let email = "";
const anonymousIds: string[] = [];

beforeAll(async () => {
  ({ id: userId, email } = await createTestUser("feedback"));
});

afterAll(async () => {
  await prisma.feedback.deleteMany({ where: { id: { in: anonymousIds } } });
  await deleteTestUser(userId);
  await prisma.$disconnect();
});

describe("avis des testeurs", () => {
  it("enregistre un avis rattaché au compte et le liste avec son email", async () => {
    const { id } = await saveFeedback(
      { message: "safe to delete : avis de test", page: "/kana", contact: null },
      userId,
    );

    const entry = (await listRecentFeedback(200)).find((candidate) => candidate.id === id);
    expect(entry).toMatchObject({ message: "safe to delete : avis de test", page: "/kana", email });
  });

  it("accepte un avis sans compte, avec un email de contact", async () => {
    const { id } = await saveFeedback(
      { message: "safe to delete : avis anonyme", page: null, contact: "lea@example.com" },
      null,
    );
    anonymousIds.push(id);

    const entry = (await listRecentFeedback(200)).find((candidate) => candidate.id === id);
    expect(entry).toMatchObject({ email: null, contact: "lea@example.com" });
  });

  it("marque un avis comme traité, puis le remet à traiter", async () => {
    const { id } = await saveFeedback({ message: "safe to delete : à traiter", page: null, contact: null }, userId);

    expect(await setFeedbackHandled(id, true)).toBe(true);
    expect((await listRecentFeedback(500)).find((entry) => entry.id === id)?.handled).toBe(true);

    await setFeedbackHandled(id, false);
    expect((await listRecentFeedback(500)).find((entry) => entry.id === id)?.handled).toBe(false);
    expect(await setFeedbackHandled("avis-inexistant", true)).toBe(false);
  });

  it("efface les avis d'un compte supprimé", async () => {
    const other = await createTestUser("feedback-deleted");
    const { id } = await saveFeedback(
      { message: "safe to delete : avant suppression", page: null, contact: null },
      other.id,
    );

    await deleteTestUser(other.id);

    expect(await prisma.feedback.findUnique({ where: { id } })).toBeNull();
  });
});
