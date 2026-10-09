import { afterEach, describe, expect, it } from "vitest";

import { accessLevelOf, awaitsEmailVerification, claudeDailyLimit, isValidInviteCode } from "./access";

afterEach(() => {
  delete process.env.OWNER_EMAIL;
  delete process.env.CLAUDE_MAX_CALLS_PER_TESTER_PER_DAY;
});

describe("niveaux d'accès", () => {
  it("le compte OWNER_EMAIL est propriétaire, quel que soit son champ access", () => {
    process.env.OWNER_EMAIL = "moi@example.com";
    expect(accessLevelOf({ email: "Moi@Example.com", access: "demo" })).toBe("owner");
    expect(accessLevelOf({ email: "lea@example.com", access: "tester" })).toBe("tester");
    expect(accessLevelOf({ email: "lea@example.com", access: "n'importe quoi" })).toBe("demo");
  });

  it("un code testeur en attente de confirmation n'ouvre pas l'IA", () => {
    const pending = { email: "lea@example.com", access: "tester-pending" };
    expect(accessLevelOf(pending)).toBe("demo");
    expect(awaitsEmailVerification(pending)).toBe(true);
    expect(awaitsEmailVerification({ ...pending, access: "tester" })).toBe(false);
    expect(awaitsEmailVerification({ ...pending, access: "demo" })).toBe(false);
  });

  it("le propriétaire n'attend jamais de confirmation", () => {
    process.env.OWNER_EMAIL = "moi@example.com";
    const owner = { email: "moi@example.com", access: "tester-pending" };
    expect(accessLevelOf(owner)).toBe("owner");
    expect(awaitsEmailVerification(owner)).toBe(false);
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
