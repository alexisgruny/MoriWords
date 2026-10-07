import { describe, expect, it } from "vitest";

import { lookupLocalMeaning } from "./local-dictionary";

describe("lookupLocalMeaning", () => {
  it("trouve un mot du vocabulaire des cours", () => {
    expect(lookupLocalMeaning("旅館")).toEqual({ translation: "auberge japonaise", explanation: expect.stringContaining("cours") });
  });

  it("trouve un mot des mini-jeux, écrit en kanji ou en kana", () => {
    expect(lookupLocalMeaning("意見")?.translation).toBe("avis");
    expect(lookupLocalMeaning("いけん")?.translation).toBe("avis");
  });

  it("trouve un mot des titres et répliques d'animes, sans la précision entre parenthèses", () => {
    expect(lookupLocalMeaning("海賊")?.translation).toBe("pirate");
    expect(lookupLocalMeaning("巨人")?.translation).toBe("géant");
  });

  it("donne le sens d'un kanji seul", () => {
    expect(lookupLocalMeaning("擁")?.explanation).toEqual(expect.stringContaining("kanji"));
  });

  it("ne devine rien pour un mot inconnu ou vide", () => {
    expect(lookupLocalMeaning("鬱蒼とした")).toBeNull();
    expect(lookupLocalMeaning("  ")).toBeNull();
  });
});
