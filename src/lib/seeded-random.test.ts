import { describe, expect, it } from "vitest";

import { seededRandom } from "./seeded-random";

describe("seededRandom", () => {
  // Valeurs figées : les examens blancs et le défi du jour en dépendent. Si
  // elles changent, les tirages déjà vus par les utilisateurs changent aussi.
  it("redonne la même suite pour une graine connue", () => {
    const random = seededRandom(42);
    expect([random(), random(), random()]).toEqual([0.6011037519201636, 0.44829055899754167, 0.8524657934904099]);
    const zero = seededRandom(0);
    expect([zero(), zero()]).toEqual([0.26642920868471265, 0.0003297457005828619]);
  });

  it("donne deux suites identiques pour la même graine, différentes sinon", () => {
    const a = seededRandom(123);
    const b = seededRandom(123);
    const c = seededRandom(124);
    const first = Array.from({ length: 50 }, a);
    expect(Array.from({ length: 50 }, b)).toEqual(first);
    expect(Array.from({ length: 50 }, c)).not.toEqual(first);
  });

  it("ramène la graine sur 32 bits non signés", () => {
    expect(seededRandom(-1)()).toBe(seededRandom(2 ** 32 - 1)());
    expect(seededRandom(2 ** 32)()).toBe(seededRandom(0)());
  });

  it("reste dans [0, 1)", () => {
    const random = seededRandom(7);
    for (let index = 0; index < 1000; index += 1) {
      const value = random();
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });
});
