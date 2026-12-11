import type { Metadata } from "next";
import Link from "next/link";

import { GUIDES } from "@/lib/guides/guides";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Guides pour apprendre le japonais en français · MoriWords",
  description:
    "Par où commencer le japonais, comment apprendre les hiragana, comment préparer le JLPT N5\u00A0: des guides simples pour les débutants francophones.",
  path: "/guides",
});

// Index des guides pour débutants.
export default function GuidesPage() {
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:gap-6">
        <header className="fade-in-up">
          <h1 className="text-[var(--ink)]">Guides pour débuter le japonais</h1>
          <p className="mt-2 text-[var(--muted)] max-md:text-sm">
            Les réponses aux questions qu&apos;on se pose au début, en quelques minutes de lecture.
          </p>
        </header>
        <ul className="flex flex-col gap-2 sm:gap-3">
          {GUIDES.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/guides/${guide.slug}`}
                className="token-card mb-0! block transition hover:border-[var(--accent)]"
              >
                <span className="block font-bold text-[var(--ink)]">{guide.title}</span>
                <span className="mt-1 block text-sm text-[var(--muted)] max-md:hidden">{guide.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
