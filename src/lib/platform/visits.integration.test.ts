// Vraie DB Postgres (table PlatformVisit). Dates en 2099 : aucune vraie
// visite ne tombe dans la fenêtre mesurée.
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";
import { getPlatformStats, recordPlatformVisit } from "./visits";

const NOW = new Date("2099-01-31T12:00:00Z");
const daysAgo = (days: number) => new Date(NOW.getTime() - days * 24 * 60 * 60 * 1000);
let first = { id: "", email: "" };
let second = { id: "", email: "" };

beforeAll(async () => {
  first = await createTestUser("platform-a");
  second = await createTestUser("platform-b");
});

afterAll(async () => {
  await deleteTestUser(first.id);
  await deleteTestUser(second.id);
  await prisma.$disconnect();
});

describe("visites par type d'appareil", () => {
  it("compte chaque compte une fois par appareil, sur 7 et 30 jours", async () => {
    await recordPlatformVisit(first.id, "desktop", NOW);
    await recordPlatformVisit(first.id, "desktop", NOW); // rejoué : aucune ligne en plus
    await recordPlatformVisit(first.id, "app", daysAgo(2));
    await recordPlatformVisit(second.id, "app", daysAgo(20));
    await recordPlatformVisit(second.id, "mobile", daysAgo(40)); // hors fenêtre

    expect(await prisma.platformVisit.count({ where: { userId: first.id } })).toBe(2);
    expect(await getPlatformStats(NOW)).toEqual({
      desktop: { last7Days: 1, last30Days: 1 },
      mobile: { last7Days: 0, last30Days: 0 },
      app: { last7Days: 1, last30Days: 2 },
    });
  });
});
