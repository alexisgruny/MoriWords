import type { MetadataRoute } from "next";

import { indexableKanjiPaths } from "@/lib/kanji/kanji-pages";
import { INDEXABLE_PATHS, SITE_URL } from "@/lib/site";

// Plan du site : seulement les pages publiques, plus les fiches kanji assez
// fournies (calculées ici plutôt qu'au chargement de site.ts, importé partout).
export default function sitemap(): MetadataRoute.Sitemap {
  return [...INDEXABLE_PATHS, ...indexableKanjiPaths()].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly",
    priority: path === "/bienvenue" ? 1 : path.startsWith("/parcours") ? 0.8 : 0.6,
  }));
}
