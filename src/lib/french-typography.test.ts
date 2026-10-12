import { describe, expect, it } from "vitest";

import { frenchSpacing } from "./french-typography";

describe("frenchSpacing", () => {
  it("makes the space before high punctuation and inside quotes non-breaking", () => {
    expect(frenchSpacing("Attention : « は » se lit wa !")).toBe("Attention : « は » se lit wa !");
    expect(frenchSpacing("Tu viens ? Oui ; demain.")).toBe("Tu viens ? Oui ; demain.");
  });

  it("leaves Japanese punctuation and text without spaces untouched", () => {
    expect(frenchSpacing("すごい！ 本当？")).toBe("すごい！ 本当？");
    expect(frenchSpacing("https://exemple.fr")).toBe("https://exemple.fr");
  });
});
