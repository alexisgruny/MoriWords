import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PagedBlocks } from "@/components/paged-list";
import { GRAMMAR_LEVELS, type GrammarLevel } from "@/lib/grammar/points";
import { jlptBadgeClass } from "@/lib/jlpt-badge";
import { JLPT_KANJI } from "@/lib/kanji/kanji";
import { kanjiPageHref } from "@/lib/kanji/kanji-page-path";
import { cleanReading } from "@/lib/kanji/kanji-pages";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

// Liste des kanji d'un niveau JLPT (/kanji/niveau/n5…n1) : page statique pour
// les recherches « liste kanji N5 », qui relie aussi chaque fiche kanji.
function parseLevel(value: string): GrammarLevel | null {
  const level = value.toUpperCase();
  return (GRAMMAR_LEVELS as readonly string[]).includes(level) ? (level as GrammarLevel) : null;
}

export function generateStaticParams() {
  return GRAMMAR_LEVELS.map((level) => ({ level: level.toLowerCase() }));
}

export async function generateMetadata({ params }: PageProps<"/kanji/niveau/[level]">): Promise<Metadata> {
  const level = parseLevel((await params).level);
  if (!level) return { title: "Kanji · MoriWords" };
  const count = JLPT_KANJI.filter((entry) => entry.level === level).length;
  return pageMetadata({
    title: `Liste des ${count} kanji du JLPT ${level}\u00A0: sens et lectures · MoriWords`,
    description: `Les ${count} kanji à connaître pour le JLPT ${level}, avec leur sens en français, leurs lectures on'yomi et kun'yomi et leur nombre de traits.`,
    path: `/kanji/niveau/${level.toLowerCase()}`,
  });
}

export default async function KanjiLevelPage({ params }: PageProps<"/kanji/niveau/[level]">) {
  const level = parseLevel((await params).level);
  if (!level) {
    notFound();
  }
  const entries = JLPT_KANJI.filter((entry) => entry.level === level);

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Kanji", path: "/kanji" },
          { name: `JLPT ${level}`, path: `/kanji/niveau/${level.toLowerCase()}` },
        ])}
      />
      <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:gap-6">
        <header className="fade-in-up">
          <p className="text-sm">
            <Link href="/kanji" className="link-button text-sm!">
              ← Tous les kanji
            </Link>
          </p>
          <h1 className="mt-2 text-[var(--ink)]">
            Les {entries.length} kanji du JLPT {level}
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Sens en français, lectures on&apos;yomi (d&apos;origine chinoise) et kun&apos;yomi (japonaises) de chaque
            kanji du niveau {level}. Touche un kanji pour sa fiche&nbsp;: ordre des traits, mots et phrases
            d&apos;exemple.
          </p>
          <nav className="mt-3 flex flex-wrap gap-1.5" aria-label="Autres niveaux">
            {GRAMMAR_LEVELS.map((candidate) => (
              <Link
                key={candidate}
                href={`/kanji/niveau/${candidate.toLowerCase()}`}
                aria-current={candidate === level ? "page" : undefined}
                className={`chip ${candidate === level ? "border-[var(--accent)]! bg-[var(--accent)]! text-white!" : ""}`}
              >
                {candidate}
              </Link>
            ))}
          </nav>
        </header>

        <section className="panel">
          {/* Téléphone : 9 kanji par page ; tout reste dans la page (CSS), lu par Google. */}
          <PagedBlocks
            pageSize={9}
            label="kanji"
            className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6"
            blocks={entries.map((entry) => {
              const href = kanjiPageHref(entry);
              const readings = [...entry.onReadings, ...entry.kunReadings.map(cleanReading)].slice(0, 2).join("・");
              const body = (
                <>
                  <span className="flex items-center justify-between gap-1">
                    <span className="text-3xl font-bold text-[var(--ink)]" lang="ja">
                      {entry.kanji}
                    </span>
                    <span className={jlptBadgeClass(entry.level)}>{entry.level}</span>
                  </span>
                  <span className="block truncate text-sm font-semibold text-[var(--ink)]">{entry.meaning}</span>
                  <span className="block truncate text-xs text-[var(--muted)]" lang="ja">
                    {readings}
                  </span>
                </>
              );
              return href ? (
                <Link
                  key={entry.kanji}
                  href={href}
                  className="token-card mb-0! block min-w-0 p-2! transition hover:border-[var(--accent)]"
                >
                  {body}
                </Link>
              ) : (
                <div key={entry.kanji} className="token-card mb-0! block min-w-0 p-2!">
                  {body}
                </div>
              );
            })}
          />
        </section>
      </div>
    </main>
  );
}
