import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { JLPT_KANJI } from "@/lib/kanji/kanji";
import { STROKE_CHARACTERS } from "./stroke-characters";
import { WRITABLE_KANA, hasStrokeData, isWritingSuccess, kanjiToDraw, strokeDataUrl } from "./writing";

const strokeCount = (character: string): number => {
  const file = path.join(process.cwd(), "public", strokeDataUrl(character));
  return (JSON.parse(fs.readFileSync(file, "utf8")) as { strokes: string[] }).strokes.length;
};

describe("writing", () => {
  it("names stroke files by hexadecimal code point", () => {
    expect(strokeDataUrl("あ")).toBe("/strokes/3042.json");
    expect(strokeDataUrl("食")).toBe("/strokes/98df.json");
  });

  it("counts a character as written only without help and with at most one mistake", () => {
    expect(isWritingSuccess({ mistakes: 1, assisted: false })).toBe(true);
    expect(isWritingSuccess({ mistakes: 2, assisted: false })).toBe(false);
    expect(isWritingSuccess({ mistakes: 0, assisted: true })).toBe(false);
  });

  it("has a stroke file for every writable kana, with the split loops merged back", () => {
    expect(WRITABLE_KANA).toHaveLength(142);
    // Kana à boucle que la source découpait en plus de morceaux que de traits.
    expect(strokeCount("あ")).toBe(3);
    expect(strokeCount("ぬ")).toBe(2);
    expect(strokeCount("の")).toBe(1);
    expect(strokeCount("ぱ")).toBe(4);
    for (const entry of WRITABLE_KANA) {
      expect(strokeCount(entry.kana)).toBeGreaterThan(0);
    }
  });

  // Lit les ~2 000 fichiers de tracé : délai plus large quand la machine est chargée.
  it("has a stroke file for every JLPT kanji, with its standard stroke count", () => {
    // 衷 : un trait découpé en deux dans la source (tolérance connue).
    const mismatches = JLPT_KANJI.filter((entry) => strokeCount(entry.kanji) !== entry.strokeCount).map(
      (entry) => entry.kanji,
    );
    expect(mismatches).toEqual(["衷"]);
  }, 30_000);
});

describe("tracés connus côté client", () => {
  // La liste générée doit suivre public/strokes (régénérer avec le script).
  it("liste exactement les caractères de public/strokes", () => {
    const files = fs
      .readdirSync(path.join(process.cwd(), "public", "strokes"))
      .filter((name) => name.endsWith(".json"))
      .map((name) => String.fromCodePoint(parseInt(name, 16)));
    expect([...STROKE_CHARACTERS].sort()).toEqual(files.sort());
  });

  it("connaît les kana et les kanji JLPT, pas 々, 〇 ni les kanji hors JLPT", () => {
    expect(hasStrokeData("あ")).toBe(true);
    expect(hasStrokeData("ア")).toBe(true);
    expect(hasStrokeData("一")).toBe(true);
    for (const char of ["々", "〇", "㐀", "𠀋", "龯", "a", ""]) expect(hasStrokeData(char)).toBe(false);
  });

  it("ne fait dessiner que les kanji qui ont un tracé", () => {
    expect(kanjiToDraw("食べる")).toEqual([0]);
    expect(kanjiToDraw("人々")).toEqual([0]);
    expect(kanjiToDraw("〇時")).toEqual([1]);
    expect(kanjiToDraw("㐀人")).toEqual([1]);
    expect(kanjiToDraw("たべる")).toEqual([]);
    expect(kanjiToDraw("")).toEqual([]);
  });

  // Positions en caractères (pas en unités UTF-16) : un kanji hors BMP compte pour un.
  it("compte les positions par caractère", () => {
    expect(kanjiToDraw("𠀋人")).toEqual([1]);
  });
});
