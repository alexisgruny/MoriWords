// Fiches kanji publiques (/kanji/[kanji]) : niveaux couverts et chemin. Sans
// données, pour être importé côté navigateur sans alourdir la page.
export const KANJI_PAGE_LEVELS = ["N5", "N4", "N3"];

export function kanjiPagePath(kanji: string): string {
  return `/kanji/${encodeURIComponent(kanji)}`;
}

export function kanjiPageHref(entry: { kanji: string; level?: string }): string | null {
  return entry.level && KANJI_PAGE_LEVELS.includes(entry.level) ? kanjiPagePath(entry.kanji) : null;
}
