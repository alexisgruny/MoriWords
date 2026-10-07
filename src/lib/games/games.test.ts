import { describe, expect, it } from "vitest";

import { WORD_LEVELS } from "@/lib/difficulty/classify";
import { findUnknownWords } from "@/lib/spellcheck/check-french";
import { ANIME_TITLES, animePoints } from "./anime";
import { conjugationForms } from "@/lib/conjugation/forms";
import { ANIME_QUOTES } from "./anime-quotes";
import { buildCrossword, solutionCells, wordCells } from "./crossword";
import { PARTICLE_SENTENCES } from "./particles";
import { checkPlayerMove, computerMove, endsWithN, lastKana } from "./shiritori";
import { GAME_WORDS } from "./words";

describe("mots des mini-jeux", () => {
  it("are all N5 words, without duplicates", () => {
    // ご飯 est rangé sous 御飯 dans les listes JLPT.
    const isN5 = (word: { kana: string; written: string }) =>
      [word.written, word.written.replace("ご飯", "御飯"), word.kana].some((key) => WORD_LEVELS[key] === "N5");
    const notN5 = GAME_WORDS.filter((word) => !isN5(word));
    expect(notN5.map((word) => `${word.written} (${word.kana})`)).toEqual([]);
    expect(new Set(GAME_WORDS.map((word) => word.kana)).size).toBe(GAME_WORDS.length);
  });

  it("have French meanings without spelling mistakes", () => {
    expect(GAME_WORDS.flatMap((word) => findUnknownWords(word.fr))).toEqual([]);
  });
});

describe("shiritori", () => {
  it("uses the last kana, ignoring ー and enlarging small kana", () => {
    expect(lastKana("コーヒー")).toBe("ひ");
    expect(lastKana("でんしゃ")).toBe("や");
    expect(lastKana("ねこ")).toBe("こ");
    expect(endsWithN("ほん")).toBe(true);
  });

  it("checks the player's word", () => {
    const used = new Set(["ねこ"]);
    expect(checkPlayerMove("こども", "ねこ", used)).toMatchObject({ ok: true });
    expect(checkPlayerMove("いぬ", "ねこ", used)).toEqual({ ok: false, reason: "lettre" });
    expect(checkPlayerMove("こんぴゅーた", "ねこ", used)).toEqual({ ok: false, reason: "inconnu" });
    expect(checkPlayerMove("ねこ", "あね", used)).toEqual({ ok: false, reason: "deja" });
  });

  it("makes the computer avoid words ending in ん", () => {
    const move = computerMove("ねこ", new Set(), (words) => words[0]);
    expect(move).not.toBeNull();
    expect(endsWithN(move?.kana ?? "")).toBe(false);
  });
});

describe("mots croisés", () => {
  it("builds a consistent grid with crossings", () => {
    let seed = 7;
    const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const crossword = buildCrossword(random);
    expect(crossword.words.length).toBeGreaterThanOrEqual(4);
    // Une lettre par case même là où deux mots se croisent.
    const cells = new Map<string, string>();
    for (const placed of crossword.words) {
      wordCells(placed).forEach((cell, index) => {
        const letter = [...placed.word.kana][index];
        expect(cells.get(cell) ?? letter).toBe(letter);
        cells.set(cell, letter);
      });
    }
    expect(solutionCells(crossword).size).toBe(cells.size);
    const total = crossword.words.reduce((sum, placed) => sum + placed.word.kana.length, 0);
    expect(cells.size).toBeLessThan(total);
  });
});

describe("quel anime", () => {
  it("has enough unique titles for a game with three wrong choices", () => {
    expect(ANIME_TITLES.length).toBeGreaterThanOrEqual(13);
    expect(new Set(ANIME_TITLES.map((anime) => anime.fr)).size).toBe(ANIME_TITLES.length);
    expect(new Set(ANIME_TITLES.map((anime) => anime.ja)).size).toBe(ANIME_TITLES.length);
    for (const anime of ANIME_TITLES) {
      expect(anime.kana).toMatch(/^[ぁ-ゟー・]+$/);
      expect(anime.parts.length).toBeGreaterThan(0);
    }
  });

  it("gives 3, 2 then 1 point depending on the hints, 0 when wrong", () => {
    expect([0, 1, 2].map((hints) => animePoints(hints, true))).toEqual([3, 2, 1]);
    expect(animePoints(0, false)).toBe(0);
  });

  it("has French explanations without spelling mistakes (names and quoted English words apart)", () => {
    const names = new Set(["Naruto", "Chihiro", "Sen", "Totoro", "Conan", "Seiya", "Tsubasa", "Hauru", "Laputa", "Nausicaä", "Tokyo", "Peter", "Pan", "Frieren", "JoJo", "seinto", "gūru", "slime", "ramen", "one", "piece", "death", "slam", "dunk", "smashé"]);
    const texts = ANIME_TITLES.flatMap((anime) => [anime.literal, ...anime.parts.map((part) => part.fr)]);
    expect(texts.flatMap((text) => findUnknownWords(text)).filter((word) => !names.has(word))).toEqual([]);
  });
});

describe("répliques cultes", () => {
  it("point to an anime of the title list, with a reading without kanji", () => {
    const titles = new Set(ANIME_TITLES.map((anime) => anime.fr));
    expect(ANIME_QUOTES.filter((quote) => !titles.has(quote.anime)).map((quote) => quote.anime)).toEqual([]);
    expect(new Set(ANIME_QUOTES.map((quote) => quote.anime)).size).toBeGreaterThanOrEqual(10);
    for (const quote of ANIME_QUOTES) {
      expect(quote.kana).toMatch(/^[\u3040-\u30ff、！？]+$/);
    }
  });

  it("have French texts without spelling mistakes (names apart)", () => {
    const names = new Set(["Kenshiro", "Eren", "Erwin", "Luffy", "Naruto", "Gojo", "Tanjiro", "Giyu", "Goku", "Kamehameha", "Hawaï", "Conan", "Bunny", "Light", "Shinji", "Elric", "Pazu", "Sheeta", "Muska", "Laputa", "Moro", "Sacha", "Pikachu", "Jotaro", "Seiya", "Olive", "Kagome", "Anzai", "Kirito", "kosumo", "dōri", "ha", "turn", "draw", "nani", "qu'Eren", "jutsu", "saikyō", "Rei", "Ashitaka", "pfff", ...ANIME_TITLES.flatMap((anime) => anime.fr.split(/[\s,]+/))]);
    const texts = ANIME_QUOTES.flatMap((quote) => [quote.fr, quote.speaker, quote.context, ...quote.parts.map((part) => part.fr)]);
    expect(texts.flatMap((text) => findUnknownWords(text)).filter((word) => !names.has(word))).toEqual([]);
  });
});

describe("pages des répliques", () => {
  it("have unique lowercase slugs and existing grammar links", () => {
    expect(new Set(ANIME_QUOTES.map((quote) => quote.slug)).size).toBe(ANIME_QUOTES.length);
    const formIds = new Set(conjugationForms.map((form) => form.id));
    for (const quote of ANIME_QUOTES) {
      expect(quote.slug).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      if (quote.grammar) expect(formIds.has(quote.grammar)).toBe(true);
    }
  });
});

describe("particules", () => {
  it("never lists the answer among the wrong choices", () => {
    for (const sentence of PARTICLE_SENTENCES) {
      expect(sentence.wrong).not.toContain(sentence.answer);
      expect(new Set(sentence.wrong).size).toBe(3);
    }
    expect(PARTICLE_SENTENCES.flatMap((sentence) => findUnknownWords(sentence.fr))).toEqual([]);
  });
});

describe("mots N5 du jeu", () => {
  it("have unique written forms (the memory game matches pairs on them)", () => {
    expect(new Set(GAME_WORDS.map((word) => word.written)).size).toBe(GAME_WORDS.length);
  });
});

describe("mots N4 du jeu", () => {
  it("are all N4 words, unique, with French meanings spelled correctly", async () => {
    const { GAME_WORDS_N4 } = await import("./words");
    const notN4 = GAME_WORDS_N4.filter((word) => (WORD_LEVELS[word.written] ?? WORD_LEVELS[word.kana]) !== "N4");
    expect(notN4.map((word) => word.written)).toEqual([]);
    expect(new Set(GAME_WORDS_N4.map((word) => word.written)).size).toBe(GAME_WORDS_N4.length);
    expect(new Set(GAME_WORDS_N4.map((word) => word.fr)).size).toBe(GAME_WORDS_N4.length);
    expect(GAME_WORDS_N4.flatMap((word) => findUnknownWords(word.fr))).toEqual([]);
  });
});

describe("jeux avec les mots N4", () => {
  it("builds a crossword from N4 words", async () => {
    const { GAME_WORDS_N4 } = await import("./words");
    let seed = 11;
    const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const crossword = buildCrossword(random, 6, GAME_WORDS_N4);
    expect(crossword.words.length).toBeGreaterThanOrEqual(4);
    crossword.words.forEach((placed) => expect(GAME_WORDS_N4).toContain(placed.word));
  });

  it("lets shiritori use N4 words too", () => {
    // こころ (心) est un mot N4 : refusé avant, accepté maintenant.
    expect(checkPlayerMove("こころ", "ねこ", new Set())).toMatchObject({ ok: true });
  });
});
