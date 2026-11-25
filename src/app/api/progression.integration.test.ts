// Vraie DB Postgres : la route fusionne la copie envoyée avec celle du compte.
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

const { testUser } = vi.hoisted(() => ({ testUser: { id: "", email: "" } }));

vi.mock("@/lib/auth/session", () => ({ requireUser: async () => testUser }));
vi.mock("@/lib/security/rate-limit", () => ({ limitUserWrites: async () => null }));

import { GET, PUT } from "@/app/api/progression/route";
import { EMPTY_STATE } from "@/lib/achievements/achievements";
import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";

beforeAll(async () => {
  Object.assign(testUser, await createTestUser("progression"));
});

afterAll(async () => {
  await deleteTestUser(testUser.id);
  await prisma.$disconnect();
});

const put = (body: unknown) =>
  PUT(new Request("http://localhost/api/progression", { method: "PUT", body: JSON.stringify(body) }));

describe("/api/progression", () => {
  it("merges two devices without losing anything", async () => {
    const phone = {
      achievements: { stats: { ...EMPTY_STATE.stats, correct: 30, lessons: ["a"] }, unlocked: {} },
      records: { chrono: 12 },
    };
    const laptop = {
      achievements: { stats: { ...EMPTY_STATE.stats, correct: 5, lessons: ["b"] }, unlocked: {} },
      records: { chrono: 9, memory: 20 },
    };

    expect((await put(phone)).status).toBe(200);
    const merged = (await (await put(laptop)).json()) as typeof phone;
    expect(merged.achievements.stats.correct).toBe(30);
    expect(merged.achievements.stats.lessons.sort()).toEqual(["a", "b"]);
    expect(merged.records).toEqual({ chrono: 12, memory: 20 });

    const stored = (await (await GET(new Request("http://localhost/api/progression"))).json()) as typeof phone;
    expect(stored.records.chrono).toBe(12);
  });

  it("rejects an invalid body", async () => {
    expect((await put({ achievements: "oops" })).status).toBe(400);
  });
});
