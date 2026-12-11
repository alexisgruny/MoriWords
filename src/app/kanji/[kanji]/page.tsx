import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AddKanjiToDeck } from "@/components/add-kanji-to-deck";
import { KanjiMarkPanel } from "@/components/mastery";
import { StrokeAnimation } from "@/components/character-dialog";
import { PagedBlocks, ScreenPager } from "@/components/paged-list";
import { SignupInvite } from "@/components/signup-invite";
import { SpeakButton } from "@/components/speak-button";
import { jlptBadgeClass } from "@/lib/jlpt-badge";
import { KANJI_WITH_PAGE, cleanReading, findKanjiPage, kanjiPageContent, kanjiPagePath } from "@/lib/kanji/kanji-pages";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

// Fiche d'un kanji (N5 à N3) : sens, lectures, ordre des traits, mots et
// phrases des cours qui l'utilisent. Pages statiques, sans appel à Claude.
export function generateStaticParams() {
  return KANJI_WITH_PAGE.map((entry) => ({ kanji: entry.kanji }));
}

// Le kanji arrive encodé dans l'adresse (%E9%A3%9F) selon le chemin d'accès.
function decodeKanji(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export async function generateMetadata({ params }: PageProps<"/kanji/[kanji]">): Promise<Metadata> {
  const entry = findKanjiPage(decodeKanji((await params).kanji));
  if (!entry) return { title: "Kanji · MoriWords" };

  const content = kanjiPageContent(entry);
  const readings = [...entry.onReadings, ...entry.kunReadings.map(cleanReading)].slice(0, 3).join(", ");
  const metadata = pageMetadata({
    title: `Kanji ${entry.kanji} : ${entry.meaning.split(",")[0]} (JLPT ${entry.level}) · MoriWords`,
    description: `${entry.kanji} (${readings}) veut dire «\u00A0${entry.meaning}\u00A0». Lectures on'yomi et kun'yomi, ordre des traits${content.words.length ? ", mots" : ""}${content.examples.length ? " et phrases d'exemple" : ""} en français.`,
    path: kanjiPagePath(entry.kanji),
  });
  // Sans mot ni phrase d'exemple, la fiche reste utile mais trop mince pour Google.
  return content.words.length || content.examples.length
    ? metadata
    : { ...metadata, robots: { index: false, follow: true } };
}

export default async function KanjiPage({ params }: PageProps<"/kanji/[kanji]">) {
  const entry = findKanjiPage(decodeKanji((await params).kanji));
  if (!entry) {
    notFound();
  }
  const { words, examples, lessons, previous, next } = kanjiPageContent(entry);
  const kunReadings = entry.kunReadings.map(cleanReading);

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "DefinedTerm",
            name: entry.kanji,
            description: `${entry.meaning} · lectures\u00A0: ${[...entry.onReadings, ...kunReadings].join(", ")}`,
            inDefinedTermSet: { "@type": "DefinedTermSet", name: "Kanji du JLPT", url: `${SITE_URL}/kanji` },
            url: `${SITE_URL}${kanjiPagePath(entry.kanji)}`,
          },
          breadcrumbJsonLd([
            { name: "Kanji", path: "/kanji" },
            { name: `JLPT ${entry.level}`, path: `/kanji/niveau/${entry.level.toLowerCase()}` },
            { name: entry.kanji, path: kanjiPagePath(entry.kanji) },
          ]),
        ]}
      />
      <div className="mx-auto flex max-w-3xl flex-col gap-4 sm:gap-6">
        <header className="fade-in-up">
          <p className="text-sm">
            <Link href={`/kanji/niveau/${entry.level.toLowerCase()}`} className="link-button text-sm!">
              ← Kanji du JLPT {entry.level}
            </Link>
          </p>
          {/* Téléphone : le sens à côté du kanji, plus petit (sous le kanji, un sens
              long sur deux lignes faisait déborder le premier écran). */}
          <h1 className="mt-2 flex items-center gap-x-3 text-[var(--ink)] md:flex-wrap md:items-baseline">
            <span className="text-5xl" lang="ja">
              {entry.kanji}
            </span>
            <span className="min-w-0 text-lg! leading-tight md:text-2xl!">{entry.meaning}</span>
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[var(--muted)]">
            <span className={jlptBadgeClass(entry.level)}>{entry.level}</span>
            Kanji du JLPT {entry.level} · {entry.strokeCount} trait{entry.strokeCount > 1 ? "s" : ""}
          </p>
        </header>

        {/* Téléphone : un bloc par écran ; tout reste dans la page (CSS), lu par Google. */}
        <ScreenPager
          label={`Fiche du kanji ${entry.kanji}`}
          desktopClassName="flex flex-col gap-4 sm:gap-6"
          screens={[
            {
              key: "lectures",
              title: "Lectures",
              content: (
                <section className="panel flex flex-col items-center gap-4 sm:flex-row sm:items-start">
                  <StrokeAnimation character={entry.kanji} size={180} />
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <h2 className="text-lg font-bold text-[var(--ink)]">Lectures</h2>
                    {entry.onReadings.length ? (
                      <p className="flex flex-wrap items-center gap-2 text-[var(--ink)]">
                        <span className="eyebrow">On&apos;yomi</span>
                        <span lang="ja">{entry.onReadings.join("・")}</span>
                        <SpeakButton text={entry.onReadings[0]} label="Écouter la lecture on" size="sm" />
                      </p>
                    ) : null}
                    {kunReadings.length ? (
                      <p className="flex flex-wrap items-center gap-2 text-[var(--ink)]">
                        <span className="eyebrow">Kun&apos;yomi</span>
                        <span lang="ja">{kunReadings.join("・")}</span>
                        <SpeakButton text={kunReadings[0]} label="Écouter la lecture kun" size="sm" />
                      </p>
                    ) : null}
                    <p className="text-sm text-[var(--muted)]">
                      L&apos;on&apos;yomi vient du chinois (souvent dans les mots composés), le kun&apos;yomi est la
                      lecture japonaise (souvent quand le kanji est seul).
                    </p>
                  </div>
                </section>
              ),
            },
            ...(words.length
              ? [
                  {
                    key: "mots",
                    title: "Mots",
                    content: (
                      <section className="panel">
                        <h2 className="text-lg font-bold text-[var(--ink)]">Mots avec {entry.kanji}</h2>
                        {/* Téléphone : 6 mots par page (la barre de l'écran les fait défiler). */}
                        <PagedBlocks
                          pageSize={6}
                          label="mots"
                          className="mt-3 grid grid-cols-2 gap-2"
                          blocks={words.map((word) => (
                            <div key={word.word} className="rounded-xl border border-[var(--line)] p-2 sm:p-3">
                              <span className="text-lg text-[var(--ink)] sm:text-xl" lang="ja">
                                {word.word}
                              </span>
                              {word.reading && word.reading !== word.word ? (
                                <span className="ml-2 text-sm text-[var(--muted)]" lang="ja">
                                  {word.reading}
                                </span>
                              ) : null}
                              <span className="block text-sm text-[var(--ink)]">{word.meaning}</span>
                            </div>
                          ))}
                        />
                      </section>
                    ),
                  },
                ]
              : []),
            ...(examples.length
              ? [
                  {
                    key: "exemples",
                    title: "Exemples",
                    content: (
                      <section className="panel">
                        <h2 className="text-lg font-bold text-[var(--ink)]">Phrases d&apos;exemple</h2>
                        <PagedBlocks
                          pageSize={2}
                          label="phrases"
                          className="mt-3 flex flex-col gap-3"
                          blocks={examples.map((example) => (
                            <div key={example.ja} className="border-l-2 border-[var(--accent)] pl-3">
                              <p className="text-base text-[var(--ink)] sm:text-lg" lang="ja">
                                {example.ja}
                              </p>
                              {example.reading ? (
                                <p className="text-sm text-[var(--muted)]" lang="ja">
                                  {example.reading}
                                </p>
                              ) : null}
                              <p className="text-sm text-[var(--ink)]">{example.fr}</p>
                              <Link href={example.source.href} className="link-button text-xs!">
                                {example.source.label}
                              </Link>
                            </div>
                          ))}
                        />
                      </section>
                    ),
                  },
                ]
              : []),
            {
              key: "apprendre",
              title: "Apprendre",
              content: (
                <>
                  <section className="panel flex flex-col gap-2">
                    <h2 className="text-lg font-bold text-[var(--ink)]">Apprendre {entry.kanji}</h2>
                    {lessons.map((lesson) => (
                      <Link key={lesson.href} href={lesson.href} className="link-button text-sm!">
                        📖 {lesson.course} : {lesson.title}
                      </Link>
                    ))}
                    <Link href="/exercices/kanji" className="link-button text-sm!">
                      ✍️ S&apos;entraîner sur les kanji (sens, lecture, écriture)
                    </Link>
                    <Link href="/decks/officiels" className="link-button text-sm!">
                      🗂️ Réviser les kanji du JLPT en répétition espacée
                    </Link>
                    {/* Avec un compte : garder ce kanji ; sans compte : l'invitation. */}
                    <KanjiMarkPanel kanji={entry.kanji} />
                    <AddKanjiToDeck kanji={entry.kanji} inline />
                    <SignupInvite compact place="kanji" reason={`Réviser ${entry.kanji} en répétition espacée ?`} />
                  </section>
                  <nav className="flex flex-wrap justify-between gap-3" aria-label={`Autres kanji ${entry.level}`}>
                    {previous ? (
                      <Link href={kanjiPagePath(previous.kanji)} className="secondary-button">
                        ← <span lang="ja">{previous.kanji}</span> {previous.meaning.split(",")[0]}
                      </Link>
                    ) : (
                      <span />
                    )}
                    {next ? (
                      <Link href={kanjiPagePath(next.kanji)} className="secondary-button">
                        <span lang="ja">{next.kanji}</span> {next.meaning.split(",")[0]} →
                      </Link>
                    ) : null}
                  </nav>
                </>
              ),
            },
          ]}
        />
      </div>
    </main>
  );
}
