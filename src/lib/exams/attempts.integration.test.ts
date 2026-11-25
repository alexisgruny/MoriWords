// Vraie DB Postgres : examens de palier d'un compte jetable.
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";
import { buildExam, buildPartExam } from "./build-exam";
import { getExamStatuses, parseExam, startExam, submitExam } from "./attempts";

let userId = "";
let otherId = "";

beforeAll(async () => {
  userId = (await createTestUser("exams")).id;
  otherId = (await createTestUser("exams-other")).id;
});

afterAll(async () => {
  await deleteTestUser(userId);
  await deleteTestUser(otherId);
  await prisma.$disconnect();
});

const HOUR = 60 * 60 * 1000;

const N5 = { level: "N5", part: null } as const;
const N4 = { level: "N4", part: null } as const;

describe("examens de palier", () => {
  it("resumes the same exam, grades it once and blocks a retry for 24 h after a fail", async () => {
    const start = new Date("2026-10-01T10:00:00Z");
    const first = await startExam(userId, N5, start);
    const again = await startExam(userId, N5, new Date(start.getTime() + HOUR));
    if (!first.ok || !again.ok) throw new Error("examen non lancé");
    expect(again.attemptId).toBe(first.attemptId);
    expect(again.questions).toEqual(first.questions);

    // Un autre compte ne peut pas rendre cet examen.
    const stolen = await submitExam(
      otherId,
      first.attemptId,
      first.questions.map(() => 0),
      start,
    );
    expect(stolen).toMatchObject({ ok: false, status: 404 });

    const failed = await submitExam(
      userId,
      first.attemptId,
      first.questions.map(() => -1),
      new Date(start.getTime() + HOUR),
    );
    expect(failed).toMatchObject({ ok: true, score: 0, passed: false });
    const twice = await submitExam(
      userId,
      first.attemptId,
      first.questions.map(() => -1),
      new Date(start.getTime() + HOUR),
    );
    expect(twice).toMatchObject({ ok: false, status: 409 });

    const blocked = await startExam(userId, N5, new Date(start.getTime() + 2 * HOUR));
    expect(blocked).toEqual({ ok: false, retryAt: new Date(start.getTime() + 24 * HOUR).toISOString() });
    const [n5] = await getExamStatuses(userId, new Date(start.getTime() + 2 * HOUR));
    expect(n5).toMatchObject({
      level: "N5",
      passed: false,
      bestScore: 0,
      retryAt: blocked.ok ? null : blocked.retryAt,
    });

    // Le lendemain, on peut repasser, et réussir.
    const retry = await startExam(userId, N5, new Date(start.getTime() + 25 * HOUR));
    if (!retry.ok) throw new Error("repassage refusé");
    const attempt = await prisma.examAttempt.findUniqueOrThrow({ where: { id: retry.attemptId } });
    const { answers } = buildExam("N5", attempt.seed);
    const passed = await submitExam(userId, retry.attemptId, answers, new Date(start.getTime() + 26 * HOUR));
    expect(passed).toMatchObject({ ok: true, passed: true, score: answers.length });

    const statuses = await getExamStatuses(userId, new Date(start.getTime() + 27 * HOUR));
    expect(statuses.find((status) => status.level === "N5")).toMatchObject({
      passed: true,
      retryAt: null,
      inProgress: false,
    });
  });

  it("counts an unfinished exam as failed once its time is over", async () => {
    const start = new Date("2026-10-05T10:00:00Z");
    const first = await startExam(userId, N4, start);
    if (!first.ok) throw new Error("examen non lancé");
    const late = await submitExam(
      userId,
      first.attemptId,
      first.questions.map(() => 0),
      new Date(start.getTime() + 4 * HOUR),
    );
    expect(late).toMatchObject({ ok: false, status: 409 });
    expect(await startExam(userId, N4, new Date(start.getTime() + 5 * HOUR))).toMatchObject({ ok: false });
  });

  it("lets a part exam be retaken right away and reports its status", async () => {
    const start = new Date("2026-10-08T10:00:00Z");
    const part = { level: "N5", part: 2 } as const;
    const first = await startExam(userId, part, start);
    if (!first.ok) throw new Error("examen non lancé");
    expect(first.questions).toHaveLength(20);
    const failed = await submitExam(
      userId,
      first.attemptId,
      first.questions.map(() => -1),
      new Date(start.getTime() + HOUR),
    );
    expect(failed).toMatchObject({ ok: true, passed: false });

    // Pas de délai : nouvelles questions tout de suite.
    const retry = await startExam(userId, part, new Date(start.getTime() + HOUR));
    if (!retry.ok) throw new Error("repassage refusé");
    expect(retry.attemptId).not.toBe(first.attemptId);
    const attempt = await prisma.examAttempt.findUniqueOrThrow({ where: { id: retry.attemptId } });
    expect(attempt.level).toBe("N5-p2");
    const { answers } = buildPartExam("N5", 2, attempt.seed);
    expect(await submitExam(userId, retry.attemptId, answers, new Date(start.getTime() + 2 * HOUR))).toMatchObject({
      ok: true,
      passed: true,
    });

    const n5 = (await getExamStatuses(userId, new Date(start.getTime() + 3 * HOUR))).find(
      (status) => status.level === "N5",
    );
    expect(n5?.parts[1]).toMatchObject({ id: "N5-p2", passed: true, bestScore: 20 });
    expect(n5?.parts[0]).toMatchObject({ id: "N5-p1", passed: false, bestScore: null });
  });

  it("only accepts existing parts", () => {
    expect(parseExam("N5-p1")).toEqual({ level: "N5", part: 1 });
    expect(parseExam("N5")).toEqual({ level: "N5", part: null });
    expect(parseExam("N5-p9")).toBeNull();
    expect(parseExam("N6")).toBeNull();
  });
});
