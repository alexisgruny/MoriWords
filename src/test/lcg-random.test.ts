import { describe, expect, it } from "vitest";

import { lcgRandom } from "./lcg-random";

describe("lcgRandom", () => {
  // Valeurs figées : les tests des jeux (mots mêlés, tri) en dépendent.
  it("redonne la même suite pour une graine connue", () => {
    const random = lcgRandom(1);
    expect([random(), random(), random()]).toEqual([0.5138700781390071, 0.1757413148880005, 0.15525975823402405]);
    const seven = lcgRandom(7);
    expect([seven(), seven()]).toEqual([0.5970560554414988, 0.2992647886276245]);
  });
});
