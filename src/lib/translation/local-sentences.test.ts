import { describe, expect, it } from "vitest";

import { findUnknownWords } from "@/lib/spellcheck/check-french";
import { lookupLocalSentence } from "./local-sentences";
import { STARTER_TEXT } from "./starter-text";

describe("lookupLocalSentence", () => {
  it("traduit une réplique culte, même sans sa ponctuation", () => {
    expect(lookupLocalSentence("海賊王に俺はなる！")?.translation).toBe("Le roi des pirates, c'est moi qui le deviendrai !");
    expect(lookupLocalSentence("「海賊王に 俺はなる」")?.explanation).toContain("One Piece");
  });

  it("traduit la phrase proposée par défaut sur la page d'analyse", () => {
    const result = lookupLocalSentence(STARTER_TEXT);
    expect(result).not.toBeNull();
    expect(findUnknownWords(result?.translation ?? "")).toEqual([]);
  });

  it("ne devine rien pour une phrase inconnue ou vide", () => {
    expect(lookupLocalSentence("鬱蒼とした森を歩いた。")).toBeNull();
    expect(lookupLocalSentence("  ")).toBeNull();
  });
});
