import { describe, expect, it } from "vitest";

import { INDEXABLE_PATHS } from "@/lib/site";
import { findUnknownWords } from "@/lib/spellcheck/check-french";

import { GUIDES } from "./guides";

describe("guides", () => {
  it("n'a pas de faute d'orthographe", () => {
    for (const guide of GUIDES) {
      const texts = [guide.title, guide.description, guide.intro, ...guide.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.list ?? [])]), ...guide.links.map((link) => link.label)];
      for (const text of texts) {
        expect(findUnknownWords(text), `${guide.slug} : « ${text.slice(0, 50)} »`).toEqual([]);
      }
    }
  });

  it("renvoie vers des pages qui existent", () => {
    const known = new Set([...INDEXABLE_PATHS, ...GUIDES.map((guide) => `/guides/${guide.slug}`)]);
    for (const guide of GUIDES) {
      for (const link of guide.links) {
        expect(known.has(link.href), `${guide.slug} → ${link.href}`).toBe(true);
      }
    }
  });

  it("garde des titres et descriptions à la bonne longueur pour Google", () => {
    for (const guide of GUIDES) {
      expect(guide.seoTitle.length).toBeLessThanOrEqual(75);
      expect(guide.description.length).toBeLessThanOrEqual(170);
      expect(new Set(GUIDES.map((candidate) => candidate.slug)).size).toBe(GUIDES.length);
    }
  });
});
