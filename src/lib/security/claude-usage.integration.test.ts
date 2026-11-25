// Vraie DB Postgres (compteurs et table ClaudeUsage), aucun appel à Claude.
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";

import { DEMO_CLAUDE_MESSAGE } from "@/lib/access/access";
import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";
import {
  USER_QUOTA_EXCEEDED_MESSAGE,
  consumeUserClaudeQuota,
  recordClaudeUsage,
  runWithClaudeContext,
} from "./claude-usage";

const ACTION = `test-usage-${Date.now()}`;
let userId = "";
let demoId = "";

beforeAll(async () => {
  userId = (await createTestUser("claude-usage")).id;
  demoId = (await createTestUser("claude-usage-demo", "demo")).id;
});

afterEach(() => {
  delete process.env.CLAUDE_MAX_CALLS_PER_TESTER_PER_DAY;
});

afterAll(async () => {
  await prisma.claudeUsage.deleteMany({ where: { action: ACTION } });
  await prisma.rateLimitCounter.deleteMany({ where: { key: { startsWith: `claude:user:${userId}` } } });
  await deleteTestUser(userId);
  await deleteTestUser(demoId);
  await prisma.$disconnect();
});

describe("consumeUserClaudeQuota", () => {
  it("has no per-account quota outside a request context", async () => {
    await expect(consumeUserClaudeQuota()).resolves.toBeNull();
  });

  it("refuses once a tester has used the daily quota", async () => {
    process.env.CLAUDE_MAX_CALLS_PER_TESTER_PER_DAY = "2";

    const results = await runWithClaudeContext({ userId, action: ACTION }, async () => [
      await consumeUserClaudeQuota(),
      await consumeUserClaudeQuota(),
      await consumeUserClaudeQuota(),
    ]);

    expect(results).toEqual([null, null, USER_QUOTA_EXCEEDED_MESSAGE]);
  });

  it("never lets a demo account call Claude, without counting anything", async () => {
    const result = await runWithClaudeContext({ userId: demoId, action: ACTION }, () => consumeUserClaudeQuota());

    expect(result).toBe(DEMO_CLAUDE_MESSAGE);
    expect(await prisma.rateLimitCounter.count({ where: { key: { startsWith: `claude:user:${demoId}` } } })).toBe(0);
  });
});

describe("recordClaudeUsage", () => {
  it("records tokens for the account and action of the current request only", async () => {
    await recordClaudeUsage({ input_tokens: 1, output_tokens: 1 });
    await runWithClaudeContext({ userId, action: ACTION }, () =>
      recordClaudeUsage({ input_tokens: 120, output_tokens: 45 }),
    );

    const rows = await prisma.claudeUsage.findMany({ where: { action: ACTION } });
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ userId, inputTokens: 120, outputTokens: 45 });
  });
});
