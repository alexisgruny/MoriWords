import { describe, expect, it } from "vitest";

import { kanjiPageHref } from "./kanji-page-path";
import { KANJI_WITH_PAGE, findKanjiPage, indexableKanjiPaths, kanjiPageContent, kanjiPagePath } from "./kanji-pages";

describe("fiches kanji", () => {
  it("couvre les kanji N5 à N3, pas N2 ni N1", () => {
    expect(KANJI_WITH_PAGE.length).toBeGreaterThan(500);
    expect(new Set(KANJI_WITH_PAGE.map((entry) => entry.level))).toEqual(new Set(["N5", "N4", "N3"]));
    expect(kanjiPageHref({ kanji: "擁", level: "N1" })).toBeNull();
  });

  it("encode le kanji dans l'adresse", () => {
    expect(kanjiPagePath("食")).toBe("/kanji/%E9%A3%9F");
    expect(kanjiPageHref({ kanji: "食", level: "N5" })).toBe("/kanji/%E9%A3%9F");
  });

  it("rassemble mots, phrases et leçons d'un kanji courant", () => {
    const entry = findKanjiPage("食");
    expect(entry).toBeDefined();
    const content = kanjiPageContent(entry!);
    expect(content.words.some((word) => word.word === "食べる")).toBe(true);
    expect(content.examples.length).toBeGreaterThan(0);
    expect(content.examples.every((example) => example.ja.includes("食"))).toBe(true);
    expect(content.next).not.toBeNull();
  });

  it("n'indexe que les fiches qui ont des mots ou des phrases", () => {
    const paths = indexableKanjiPaths();
    expect(paths.length).toBeGreaterThan(400);
    expect(paths.length).toBeLessThan(KANJI_WITH_PAGE.length);
    expect(paths).toContain(kanjiPagePath("食"));
  });
});
