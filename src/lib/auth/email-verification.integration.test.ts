// Vraie DB Postgres : confirmation de l'adresse e-mail, l'email étant
// intercepté au lieu d'être envoyé (aucun appel à Resend).
import { afterAll, describe, expect, it, vi } from "vitest";

const { sentEmails } = vi.hoisted(() => {
  // Les variables doivent exister avant le chargement de la config Better Auth.
  process.env.RESEND_API_KEY = "test-key";
  process.env.EMAIL_FROM = "MoriWords <test@example.com>";
  return { sentEmails: [] as Array<{ to: string; url: string }> };
});

vi.mock("@/lib/email/send-email", () => ({
  isEmailConfigured: true,
  sendPasswordResetEmail: async () => {},
  sendVerificationEmail: async (to: string, _name: string, url: string) => {
    sentEmails.push({ to, url });
  },
}));

import { getAccessStatus, grantTesterFromCode, setAccess } from "@/lib/access/access";
import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/db/prisma";

const email = `safe-to-delete-verify-${Date.now()}@example.com`;
const adminPicked = `safe-to-delete-verify-admin-${Date.now()}@example.com`;

afterAll(async () => {
  await prisma.user.deleteMany({ where: { email: { in: [email, adminPicked] } } });
  delete process.env.RESEND_API_KEY;
  delete process.env.EMAIL_FROM;
  await prisma.$disconnect();
});

// Inscription et connexion hachent le mot de passe (scrypt, gourmand en
// processeur) : sous la charge de toute la suite, 30 s ne suffisaient pas.
describe("confirmation de l'adresse e-mail", { timeout: 120_000 }, () => {
  it("envoie un lien à l'inscription ; le code testeur n'ouvre l'IA qu'après le clic", async () => {
    const { user } = await auth.api.signUpEmail({
      body: { email, password: "mot-de-passe-jetable", name: "Confirmation jetable" },
    });

    // La connexion reste possible sans confirmation.
    await expect(auth.api.signInEmail({ body: { email, password: "mot-de-passe-jetable" } })).resolves.toBeTruthy();

    const sent = sentEmails.find((entry) => entry.to === email);
    expect(sent).toBeDefined();
    const token = new URL(sent!.url, "http://localhost").searchParams.get("token") ?? "";
    expect(token.length).toBeGreaterThan(10);

    await grantTesterFromCode(user.id);
    expect(await getAccessStatus(user.id)).toMatchObject({ level: "demo", limit: 0, awaitingEmailVerification: true });

    await auth.api.verifyEmail({ query: { token } });

    expect((await prisma.user.findUnique({ where: { id: user.id } }))?.emailVerified).toBe(true);
    expect(await getAccessStatus(user.id)).toMatchObject({
      level: "tester",
      limit: 20,
      awaitingEmailVerification: false,
    });
  });

  it("un testeur choisi dans /admin a l'IA tout de suite, sans confirmation", async () => {
    const { user } = await auth.api.signUpEmail({
      body: { email: adminPicked, password: "mot-de-passe-jetable", name: "Admin jetable" },
    });
    await setAccess(user.id, "tester");
    expect(await getAccessStatus(user.id)).toMatchObject({ level: "tester", awaitingEmailVerification: false });
  });
});
