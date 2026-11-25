import { describe, expect, it } from "vitest";

import type { Lesson } from "@/lib/course/lessons";
import { LESSONS, stripMarks } from "@/lib/course/lessons";
import { N1_LESSONS } from "@/lib/course/n1-lessons";
import { N2_LESSONS } from "@/lib/course/n2-lessons";
import { N3_LESSONS } from "@/lib/course/n3-lessons";
import { N4_LESSONS } from "@/lib/course/n4-lessons";
import { N5_LESSONS } from "@/lib/course/n5-lessons";
import { ANIME_TITLES } from "@/lib/games/anime";
import { ANIME_QUOTES } from "@/lib/games/anime-quotes";
import { PARTICLE_SENTENCES } from "@/lib/games/particles";
import { GAME_WORDS, GAME_WORDS_N4 } from "@/lib/games/words";
import { GRAMMAR_POINT_DETAILS } from "@/lib/grammar/point-details";
import { GUIDES } from "@/lib/guides/guides";
import JLPT_MEANINGS from "@/lib/translation/data/jlpt-meanings.json";
import { lookupLocalSentence } from "@/lib/translation/local-sentences";
import { STARTER_TEXT } from "@/lib/translation/starter-text";
import { findUnknownWords } from "./check-french";

// Orthographe de tout le texte français du site, en un seul fichier : le
// dictionnaire (~300 Mo, 4 s) n'est chargé qu'une fois au lieu d'une fois par
// fichier de test (chaque fichier tourne dans son propre processus, et la
// suite saturait la mémoire du PC de dev).

// Un mot à trait d'union (Lis-les, su-shi) est bon si chacune de ses parties
// l'est : le vérificateur le prend d'un seul bloc.
const unknownWords = (texts: string[]) =>
  texts
    .flatMap((text) => findUnknownWords(text))
    .filter((word) => !(word.includes("-") && word.split("-").every((part) => findUnknownWords(part).length === 0)));

// Textes en français seulement (ni le romaji ni le japonais des exemples).
const frenchTexts = (lesson: Lesson) => [
  lesson.title,
  lesson.summary,
  ...(lesson.keyPoints ?? []),
  ...lesson.sections.flatMap((section) => [
    section.title,
    section.formula ?? "",
    section.tip ?? "",
    ...section.paragraphs,
  ]),
  ...lesson.sections.flatMap((section) => (section.examples ?? []).map((example) => example.fr)),
  ...(lesson.vocabulary ?? []).map((word) => word.fr),
  ...(lesson.exercise.kind === "lesson-qcm" ? lesson.exercise.questions.map((question) => question.fr) : []),
  ...(lesson.writing?.questions ?? []).map((question) => question.fr),
  ...(lesson.exercise.kind === "reading"
    ? [
        lesson.exercise.translation,
        ...(lesson.exercise.questions ?? []).flatMap((question) => [question.fr, question.answer, ...question.wrong]),
      ]
    : []),
];

describe("orthographe du contenu", () => {
  it.each([
    ["N5", N5_LESSONS],
    ["N4", N4_LESSONS],
    ["N3", N3_LESSONS],
    ["N2", N2_LESSONS],
    ["N1", N1_LESSONS],
  ] as const)("cours %s", (_name, lessons) => {
    expect(unknownWords(lessons.flatMap(frenchTexts).map(stripMarks))).toEqual([]);
  });

  it("parcours débutant", () => {
    const texts = LESSONS.flatMap((lesson) => [
      lesson.title,
      lesson.summary,
      ...lesson.sections.flatMap((section) => [
        section.title,
        section.tip ?? "",
        ...section.paragraphs,
        ...(section.examples ?? []).map((example) => example.fr),
      ]),
      ...(lesson.exercise.kind === "reading"
        ? [
            lesson.exercise.translation,
            ...(lesson.exercise.questions ?? []).flatMap((question) => [
              question.fr,
              question.answer,
              ...question.wrong,
            ]),
          ]
        : []),
      ...(lesson.keyPoints ?? []),
      ...(lesson.exercise.kind === "lesson-qcm" ? lesson.exercise.questions.map((question) => question.fr) : []),
      ...(lesson.writing?.questions ?? []).map((question) => question.fr),
      ...(lesson.vocabulary ?? []).map((word) => word.fr),
      ...(lesson.morePractice ? [lesson.morePractice.label] : []),
    ]);
    expect(unknownWords(texts)).toEqual([]);
  });

  it("mots des mini-jeux (N5 et N4)", () => {
    expect([...GAME_WORDS, ...GAME_WORDS_N4].flatMap((word) => findUnknownWords(word.fr))).toEqual([]);
  });

  it("phrases du jeu des particules", () => {
    expect(PARTICLE_SENTENCES.flatMap((sentence) => findUnknownWords(sentence.fr))).toEqual([]);
  });

  it("titres d'animes (noms et mots anglais cités à part)", () => {
    const names = new Set([
      "Naruto",
      "Chihiro",
      "Sen",
      "Totoro",
      "Conan",
      "Seiya",
      "Tsubasa",
      "Hauru",
      "Laputa",
      "Nausicaä",
      "Tokyo",
      "Peter",
      "Pan",
      "Frieren",
      "JoJo",
      "seinto",
      "gūru",
      "slime",
      "ramen",
      "one",
      "piece",
      "death",
      "slam",
      "dunk",
      "smashé",
    ]);
    const texts = ANIME_TITLES.flatMap((anime) => [anime.literal, ...anime.parts.map((part) => part.fr)]);
    expect(texts.flatMap((text) => findUnknownWords(text)).filter((word) => !names.has(word))).toEqual([]);
  });

  it("répliques cultes (noms à part)", () => {
    const names = new Set([
      "Kenshiro",
      "Eren",
      "Erwin",
      "Luffy",
      "Naruto",
      "Gojo",
      "Tanjiro",
      "Giyu",
      "Goku",
      "Kamehameha",
      "Hawaï",
      "Conan",
      "Bunny",
      "Light",
      "Shinji",
      "Elric",
      "Pazu",
      "Sheeta",
      "Muska",
      "Laputa",
      "Moro",
      "Sacha",
      "Pikachu",
      "Jotaro",
      "Seiya",
      "Olive",
      "Kagome",
      "Anzai",
      "Kirito",
      "kosumo",
      "dōri",
      "ha",
      "turn",
      "draw",
      "nani",
      "qu'Eren",
      "jutsu",
      "saikyō",
      "Rei",
      "Ashitaka",
      "pfff",
      ...ANIME_TITLES.flatMap((anime) => anime.fr.split(/[\s,]+/)),
    ]);
    const texts = ANIME_QUOTES.flatMap((quote) => [
      quote.fr,
      quote.speaker,
      quote.context,
      ...quote.parts.map((part) => part.fr),
    ]);
    expect(texts.flatMap((text) => findUnknownWords(text)).filter((word) => !names.has(word))).toEqual([]);
  });

  it("pièges des fiches de grammaire", () => {
    expect(
      Object.values(GRAMMAR_POINT_DETAILS).flatMap((details) => findUnknownWords(stripMarks(details.tip))),
    ).toEqual([]);
  });

  it("guides", () => {
    for (const guide of GUIDES) {
      const texts = [
        guide.title,
        guide.description,
        guide.intro,
        ...guide.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.list ?? [])]),
        ...guide.links.map((link) => link.label),
      ];
      for (const text of texts) {
        expect(findUnknownWords(text), `${guide.slug} : « ${text.slice(0, 50)} »`).toEqual([]);
      }
    }
  });

  it("sens du vocabulaire JLPT (anglais resté tel quel)", () => {
    // Relu à la main (octobre 2026) : seuls ces emprunts et noms propres restent.
    const accepted = new Set(["cola", "radio-cassette", "nori", "soba", "Ginza", "mi-mois", "tempura", "mi-parcours"]);
    const unknown = Object.values(JLPT_MEANINGS as Record<string, string>)
      .flatMap((meaning) => findUnknownWords(meaning))
      .filter((word) => !accepted.has(word));
    expect(unknown).toEqual([]);
  });

  it("traduction de la phrase proposée par défaut sur la page d'analyse", () => {
    expect(findUnknownWords(lookupLocalSentence(STARTER_TEXT)?.translation ?? "")).toEqual([]);
  });
});
