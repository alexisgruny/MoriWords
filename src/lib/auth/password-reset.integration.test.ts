// Vraie DB Postgres : parcours « mot de passe oublié » complet, l'email étant
// intercepté au lieu d'être envoyé (aucun appel à Resend).
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

const { sentEmails } = vi.hoisted(() => {
  // Les variables doivent exister avant le chargement de la config Better Auth.
  process.env.RESEND_API_KEY = "test-key";
  process.env.EMAIL_FROM = "MoriWords <test@example.com>";
  return { sentEmails: [] as Array<{ to: string; url: string }> };
});

vi.mock("@/lib/email/send-email", () => ({
  isEmailConfigured: true,
  sendPasswordResetEmail: async (to: string, _name: string, url: string) => {
    sentEmails.push({ to, url });
  },
  sendVerificationEmail: async () => {},
}));

import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/db/prisma";

const email = `safe-to-delete-reset-${Date.now()}@example.com`;

beforeAll(async () => {
  await auth.api.signUpEmail({ body: { email, password: "ancien-mot-de-passe", name: "Reset jetable" } });
});

afterAll(async () => {
  await prisma.user.deleteMany({ where: { email } });
  delete process.env.RESEND_API_KEY;
  delete process.env.EMAIL_FROM;
  await prisma.$disconnect();
});

// Hachage scrypt des mots de passe : lent sous la charge de toute la suite.
describe("mot de passe oublié", { timeout: 120_000 }, () => {
  it("envoie un lien, puis le lien permet de choisir un nouveau mot de passe", async () => {
    await auth.api.requestPasswordReset({ body: { email, redirectTo: "/nouveau-mot-de-passe" } });

    const sent = sentEmails.find((entry) => entry.to === email);
    expect(sent).toBeDefined();
    const token = new URL(sent!.url, "http://localhost").pathname.split("/").pop() ?? "";
    expect(token.length).toBeGreaterThan(10);

    await auth.api.resetPassword({ body: { newPassword: "nouveau-mot-de-passe", token } });

    await expect(auth.api.signInEmail({ body: { email, password: "nouveau-mot-de-passe" } })).resolves.toBeTruthy();
    await expect(auth.api.signInEmail({ body: { email, password: "ancien-mot-de-passe" } })).rejects.toThrow();
  });

  it("ne révèle pas si une adresse a un compte", async () => {
    const before = sentEmails.length;
    await expect(
      auth.api.requestPasswordReset({
        body: { email: "personne-inconnue@example.com", redirectTo: "/nouveau-mot-de-passe" },
      }),
    ).resolves.toBeTruthy();
    expect(sentEmails.length).toBe(before);
  });
});
