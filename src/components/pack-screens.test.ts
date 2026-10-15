import { describe, expect, it } from "vitest";

import { packScreens } from "./pack-screens";

const room = () => 501;

describe("packScreens", () => {
  it("balances screens instead of leaving one example alone in the middle", () => {
    // Règle, trois exemples, piège : le remplissage depuis la fin donnait
    // [règle] [exemple seul] [exemple + exemple + piège].
    const joined = packScreens([338, 153, 174, 153, 132], [false, true, true, true, true], room, 12);
    expect([...joined].sort()).toEqual([2, 4]);
  });

  it("does not leave the tip alone when it fits with the last example", () => {
    const joined = packScreens([174, 174, 132], [false, true, true], room, 12);
    // 174 + 174 + 132 + 2 écarts = 504 > 501 : deux écrans, le piège avec un exemple.
    expect([...joined]).toEqual([2]);
  });

  it("never joins a screen that is not joinable, nor a group that does not fit", () => {
    expect([...packScreens([100, 100, 100], [false, false, true], room, 12)]).toEqual([2]);
    expect([...packScreens([400, 400], [false, true], room, 12)]).toEqual([]);
  });

  it("keeps an unknown or too tall screen on its own", () => {
    expect([...packScreens([600, 100], [false, true], room, 12)]).toEqual([]);
    expect([...packScreens([100, Infinity], [false, true], room, 12)]).toEqual([]);
  });

  it("uses the smaller room of the first screen (lesson header)", () => {
    const smallFirst = (start: number) => (start === 0 ? 300 : 501);
    expect([...packScreens([200, 150], [false, true], smallFirst, 12)]).toEqual([]);
    expect([...packScreens([200, 150], [false, true], room, 12)]).toEqual([1]);
  });
});
