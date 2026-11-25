import { conjugationForms } from "@/lib/conjugation/forms";
import { COURSES } from "@/lib/course/courses";
import { OFFICIAL_DECKS } from "@/lib/decks/official-decks";
import { ANIME_QUOTES } from "@/lib/games/anime-quotes";
import { GAMES } from "@/lib/games/catalog";
import { grammarPoints } from "@/lib/grammar/points";
import { GUIDES } from "@/lib/guides/guides";

// Adresse publique du site (liens absolus du sitemap et des aperçus de
// partage). Surchargeable (NEXT_PUBLIC_SITE_URL) pour un environnement de test.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://moriwords.com";

// Pages lisibles sans compte, à faire connaître aux moteurs de recherche
// (les pages privées redirigent vers la connexion, voir src/proxy.ts).
export const INDEXABLE_PATHS: string[] = [
  // Page de bienvenue, servie à la racine aux visiteurs (src/proxy.ts).
  "/",
  "/guides",
  ...GUIDES.map((guide) => `/guides/${guide.slug}`),
  "/lecons",
  ...COURSES.flatMap((course) => [
    course.basePath,
    ...course.lessons.map((lesson) => `${course.basePath}/${lesson.id}`),
  ]),
  "/kana",
  "/exercices/kana",
  "/kanji",
  ...["n5", "n4", "n3", "n2", "n1"].map((level) => `/kanji/niveau/${level}`),
  "/grammaire",
  "/decks/officiels",
  ...OFFICIAL_DECKS.map((deck) => `/decks/officiels/${deck.id}`),
  ...grammarPoints.map((point) => `/grammaire/${point.id}`),
  "/conjugaison",
  ...conjugationForms.map((form) => `/conjugaison/${form.id}`),
  "/defi",
  "/jeux",
  ...GAMES.map((game) => `/jeux/${game.id}`),
  "/repliques-anime",
  ...ANIME_QUOTES.map((quote) => `/repliques-anime/${quote.slug}`),
  "/inscription",
  "/confidentialite",
  "/mentions-legales",
];
