// Vraie DB Postgres : le défi du jour est figé à sa première demande.
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { GET } from "@/app/api/defi/route";
import { prisma } from "@/lib/db/prisma";

// Un jour lointain (2052) : aucun risque de toucher au défi réel de la base de dev.
const DAY = 30_000;

async function fetchChallenge(day: number) {
  return GET(new Request(`http://localhost/api/defi?jour=${day}`));
}

beforeEach(async () => {
  vi.spyOn(Date, "now").mockReturnValue(DAY * 86_400_000 + 3_600_000);
  await prisma.dailyChallenge.deleteMany({ where: { day: { in: [DAY - 1, DAY, DAY + 1] } } });
});

afterAll(async () => {
  vi.restoreAllMocks();
  await prisma.dailyChallenge.deleteMany({ where: { day: { in: [DAY - 1, DAY, DAY + 1] } } });
  await prisma.$disconnect();
});

describe("GET /api/defi", () => {
  it("stores the challenge on the first request, then serves the stored one", async () => {
    const first = (await (await fetchChallenge(DAY)).json()) as { items: { answer: string }[] };
    expect(first.items).toHaveLength(10);
    expect(await prisma.dailyChallenge.count({ where: { day: DAY } })).toBe(1);

    // Comme si un déploiement avait changé le tirage : la version figée reste servie.
    const frozen = [{ ...first.items[0], answer: "figé" }];
    await prisma.dailyChallenge.update({ where: { day: DAY }, data: { items: frozen } });
    const second = (await (await fetchChallenge(DAY)).json()) as { items: { answer: string }[] };
    expect(second.items).toEqual(frozen);
  });

  it("refuses days too far from the server day", async () => {
    expect((await fetchChallenge(DAY + 2)).status).toBe(400);
    expect(await prisma.dailyChallenge.count({ where: { day: DAY + 2 } })).toBe(0);
  });
});
