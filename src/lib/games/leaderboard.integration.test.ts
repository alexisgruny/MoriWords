// Vraie DB Postgres : classement du grand tri, comptes jetables.
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

const { current } = vi.hoisted(() => ({ current: { user: null as { id: string; email: string } | null } }));

vi.mock("@/lib/auth/session", () => ({
  requireUser: async () => current.user ?? Response.json({ error: "Connecte-toi pour continuer." }, { status: 401 }),
  limitUserWrites: async () => null,
}));
vi.mock("@/lib/security/rate-limit", () => ({ limitUserWrites: async () => null }));

import { GET, POST } from "@/app/api/classement/route";
import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";
import { displayName, startOfWeek } from "./leaderboard";

let alice = { id: "", email: "" };
let bob = { id: "", email: "" };

beforeAll(async () => {
  alice = await createTestUser("tri-a");
  bob = await createTestUser("tri-b");
  await prisma.gameScore.deleteMany({ where: { game: "tri" } });
});

afterAll(async () => {
  await prisma.gameScore.deleteMany({ where: { userId: { in: [alice.id, bob.id] } } });
  await deleteTestUser(alice.id);
  await deleteTestUser(bob.id);
  await prisma.$disconnect();
});

const post = (body: unknown) =>
  POST(new Request("http://localhost/api/classement", { method: "POST", body: JSON.stringify(body) }));
const get = () => GET(new Request("http://localhost/api/classement?jeu=tri"));

describe("classement du grand tri", () => {
  it("keeps each account's best score, in order, with the caller's rank", async () => {
    current.user = alice;
    expect((await post({ jeu: "tri", score: 1200 })).status).toBe(201);
    expect((await post({ jeu: "tri", score: 800 })).status).toBe(201);
    current.user = bob;
    const response = await post({ jeu: "tri", score: 2500 });
    const data = (await response.json()) as {
      top: { score: number; isMe: boolean }[];
      me: { rank: number; score: number };
    };
    expect(data.top.map((row) => row.score)).toEqual([2500, 1200]);
    expect(data.top[0].isMe).toBe(true);
    expect(data.me).toEqual({ rank: 1, score: 2500 });
  });

  it("refuses an impossible score and lets anyone read the board", async () => {
    current.user = alice;
    expect((await post({ jeu: "tri", score: -5 })).status).toBe(400);
    expect((await post({ jeu: "autre", score: 10 })).status).toBe(400);
    expect((await post({ jeu: "tri", score: 2.5 })).status).toBe(400);
    current.user = null;
    const data = (await (await get()).json()) as { top: unknown[]; me: unknown };
    expect(data.top).toHaveLength(2);
    expect(data.me).toBeNull();
  });

  it("ranks the current week on its own", async () => {
    // Un score d'il y a deux semaines compte au classement général seulement.
    await prisma.gameScore.create({
      data: { userId: alice.id, game: "tri", score: 9000, createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) },
    });
    current.user = alice;
    const data = (await (await get()).json()) as {
      top: { score: number }[];
      week: { top: { score: number }[]; me: { rank: number; score: number } };
    };
    expect(data.top.map((row) => row.score)).toEqual([9000, 2500]);
    expect(data.week.top.map((row) => row.score)).toEqual([2500, 1200]);
    expect(data.week.me).toEqual({ rank: 2, score: 1200 });
  });

  it("starts the week on Monday", () => {
    expect(startOfWeek(new Date("2026-10-18T22:00:00Z")).toISOString()).toBe("2026-10-12T00:00:00.000Z");
    expect(startOfWeek(new Date("2026-10-12T00:00:00Z")).toISOString()).toBe("2026-10-12T00:00:00.000Z");
  });

  it("shows first names only", () => {
    expect(displayName("Amélie Dupont")).toBe("Amélie");
    expect(displayName("")).toBe("Joueur");
  });
});
