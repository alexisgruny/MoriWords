import { describe, expect, it } from "vitest";

import { assertSafeTestDatabaseUrl, localTestDatabaseUrl } from "./test-database.mjs";

describe("garde-fou des bases de test", () => {
  it("accepte une base locale au bon suffixe", () => {
    expect(() => assertSafeTestDatabaseUrl("postgresql://u:p@localhost:5432/moriwords_test", "test")).not.toThrow();
    expect(() => assertSafeTestDatabaseUrl("postgresql://u:p@127.0.0.1/moriwords_e2e", "e2e")).not.toThrow();
  });

  it("refuse la base de dev et un mauvais suffixe", () => {
    expect(() => assertSafeTestDatabaseUrl("postgresql://u:p@localhost:5432/moriwords", "test")).toThrow(/_test/);
    expect(() => assertSafeTestDatabaseUrl("postgresql://u:p@localhost/moriwords_e2e", "test")).toThrow(/_test/);
    expect(() => assertSafeTestDatabaseUrl("postgresql://u:p@localhost/moriwords_test_copie", "test")).toThrow();
  });

  it("refuse une base distante, même bien nommée", () => {
    expect(() =>
      assertSafeTestDatabaseUrl("postgresql://u:p@ep-x.eu-central-1.aws.neon.tech/moriwords_test", "test"),
    ).toThrow(/non local/);
  });

  it("refuse un nom qui pourrait casser la requête de création", () => {
    expect(() => assertSafeTestDatabaseUrl('postgresql://u:p@localhost/a"b_test', "test")).toThrow();
  });

  it("dérive la base de test de celle de .env, sans toucher à son nom d'origine", () => {
    const url = localTestDatabaseUrl("test");
    expect(new URL(url).pathname).toMatch(/_test$/);
  });

  it("vérifie aussi une URL fournie", () => {
    expect(() => localTestDatabaseUrl("test", "postgresql://u:p@localhost/moriwords")).toThrow();
  });

  it("la base vue par les tests est bien la base de test", () => {
    expect(process.env.DATABASE_URL).toBeDefined();
    expect(() => assertSafeTestDatabaseUrl(process.env.DATABASE_URL!, "test")).not.toThrow();
  });
});
