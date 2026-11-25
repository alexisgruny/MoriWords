// Vraie DB Postgres : accès démo / testeur d'un compte jetable.
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createTestUser, deleteTestUser } from "@/lib/auth/test-user";
import { prisma } from "@/lib/db/prisma";
import { getAccessStatus, listAccounts, setAccess } from "./access";

let userId = "";

beforeAll(async () => {
  userId = (await createTestUser("access", "demo")).id;
});

afterAll(async () => {
  await deleteTestUser(userId);
  await prisma.$disconnect();
});

describe("accès démo / testeur", () => {
  it("un nouveau compte est en démo, sans génération possible", async () => {
    expect(await getAccessStatus(userId)).toEqual({
      level: "demo",
      used: 0,
      limit: 0,
      awaitingEmailVerification: false,
    });
  });

  it("passe testeur puis repasse en démo, visible dans la liste des comptes", async () => {
    expect(await setAccess(userId, "tester")).toBe(true);
    expect(await getAccessStatus(userId)).toMatchObject({ level: "tester", limit: 20 });
    expect((await listAccounts(500)).find((account) => account.id === userId)?.level).toBe("tester");

    await setAccess(userId, "demo");
    expect((await getAccessStatus(userId)).level).toBe("demo");
  });

  it("ne modifie pas un compte inexistant", async () => {
    expect(await setAccess("compte-inexistant", "tester")).toBe(false);
  });
});
