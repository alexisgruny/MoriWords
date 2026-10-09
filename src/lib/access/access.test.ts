import { afterEach, describe, expect, it } from "vitest";

import { accessLevelOf, awaitsEmailVerification, claudeDailyLimit, isValidInviteCode } from "./access";

afterEach(() => {
  delete process.env.OWNER_EMAIL;
  delete process.env.CLAUDE_MAX_CALLS_PER_TESTER_PER_DAY;
});

describe("niveaux d'accès", () => {
  it("le compte OWNER_EMAIL est propriétaire, quel que soit son champ access", () => {
    process.env.OWNER_EMAIL = "moi@example.com";
    expect(accessLevelOf({ email: "Moi@Example.com", access: "demo", emailVerified: false })).toBe("owner");
    expect(accessLevelOf({ email: "lea@example.com", access: "tester", emailVerified: true })).toBe("tester");
    expect(accessLevelOf({ email: "lea@example.com", access: "n'importe quoi", emailVerified: true })).toBe("demo");
  });

  it("un testeur sans adresse confirmée reste en démo quand les e-mails sont configurés", () => {
    const unverified = { email: "lea@example.com", access: "tester", emailVerified: false };
    expect(accessLevelOf(unverified, true)).toBe("demo");
    expect(awaitsEmailVerification(unverified, true)).toBe(true);
    expect(accessLevelOf({ ...unverified, emailVerified: true }, true)).toBe("tester");
    // Sans envoi d'e-mails, impossible de confirmer : pas exigé.
    expect(accessLevelOf(unverified, false)).toBe("tester");
    expect(awaitsEmailVerification(unverified, false)).toBe(false);
    // Un compte démo n'attend rien.
    expect(awaitsEmailVerification({ ...unverified, access: "demo" }, true)).toBe(false);
  });

  it("le propriétaire n'a jamais besoin de confirmer", () => {
    process.env.OWNER_EMAIL = "moi@example.com";
    const owner = { email: "moi@example.com", access: "tester", emailVerified: false };
    expect(accessLevelOf(owner, true)).toBe("owner");
    expect(awaitsEmailVerification(owner, true)).toBe(false);
  });

  it("un compte démo n'a droit à aucun appel, un testeur à 20 par jour par défaut", () => {
    expect(claudeDailyLimit("demo")).toBe(0);
    expect(claudeDailyLimit("tester")).toBe(20);
    process.env.CLAUDE_MAX_CALLS_PER_TESTER_PER_DAY = "5";
    expect(claudeDailyLimit("tester")).toBe(5);
  });
});

describe("isValidInviteCode", () => {
  const env = { TESTER_INVITE_CODES: "AMIS-2026, discord-jp " };

  it("accepte un code de la liste, sans tenir compte de la casse ni des espaces", () => {
    expect(isValidInviteCode("amis-2026", env)).toBe(true);
    expect(isValidInviteCode("  DISCORD-JP ", env)).toBe(true);
  });

  it("refuse un code absent, vide, ou quand aucun code n'est configuré", () => {
    expect(isValidInviteCode("AMIS-2025", env)).toBe(false);
    expect(isValidInviteCode("", env)).toBe(false);
    expect(isValidInviteCode("AMIS-2026", {})).toBe(false);
  });
});
