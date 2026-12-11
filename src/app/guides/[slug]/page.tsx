import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import { PagedBlocks, ScreenPager } from "@/components/paged-list";
import { GUIDES, findGuide } from "@/lib/guides/guides";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

// Guide pour débutants (par où commencer, hiragana, JLPT) : texte écrit à la
// main, une section par écran sur téléphone (tout reste lu par Google).
export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const guide = findGuide((await params).slug);
  return guide
    ? pageMetadata({ title: guide.seoTitle, description: guide.description, path: `/guides/${guide.slug}` })
    : { title: "Guides · MoriWords" };
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const guide = findGuide((await params).slug);
  if (!guide) {
    notFound();
  }
  const others = GUIDES.filter((candidate) => candidate.slug !== guide.slug);

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.description,
            inLanguage: "fr",
            url: `${SITE_URL}/guides/${guide.slug}`,
            author: { "@type": "Organization", name: "MoriWords", url: SITE_URL },
            publisher: { "@type": "Organization", name: "MoriWords", url: SITE_URL },
          },
          breadcrumbJsonLd([
            { name: "Guides", path: "/guides" },
            { name: guide.title, path: `/guides/${guide.slug}` },
          ]),
        ]}
      />
      <article className="mx-auto flex max-w-3xl flex-col gap-3 sm:gap-6">
        <header className="fade-in-up">
          <p className="text-sm">
            <Link href="/guides" className="link-button text-sm!">
              ← Tous les guides
            </Link>
          </p>
          <h1 className="mt-1 text-xl! text-[var(--ink)] sm:mt-2 sm:text-[2.1rem]!">{guide.title}</h1>
          {/* Téléphone : l'intro a son propre écran, pour ne pas la répéter sur chaque section. */}
          <p className="mt-2 leading-[1.6] text-[var(--muted)] max-md:hidden">{guide.intro}</p>
        </header>

        <ScreenPager
          label={`Sections du guide «\u00A0${guide.title} »`}
          desktopClassName="flex flex-col gap-5"
          screens={[
            {
              key: "intro",
              title: "Introduction",
              phoneOnly: true,
              content: (
                <section className="panel">
                  <p className="leading-[1.6] text-[var(--ink)]">{guide.intro}</p>
                </section>
              ),
            },
            ...guide.sections.map((section) => {
              const ListTag = section.ordered ? "ol" : "ul";
              return {
                key: section.heading,
                title: section.heading,
                content: (
                  <section className="panel">
                    <h2 className="text-lg font-bold text-[var(--ink)]">{section.heading}</h2>
                    {/* Téléphone : un bloc par page, défilé par la barre de l'écran
                        (un paragraphe qui annonce la suite par « : » reste avec elle). */}
                    <PagedBlocks
                      pageSize={1}
                      label="partie"
                      className="flex flex-col"
                      blocks={groupAnnouncements(
                        [
                          ...section.paragraphs.map((paragraph) => (
                            <p
                              key={paragraph}
                              className="mt-2 leading-[1.6] text-[var(--ink)] max-md:text-[0.95rem] max-md:leading-[1.5] sm:mt-3"
                            >
                              {paragraph}
                            </p>
                          )),
                          ...(section.list
                            ? [
                                <ListTag
                                  key="liste"
                                  className={`mt-2 flex flex-col gap-1 pl-5 leading-[1.45] max-md:text-[0.95rem] sm:gap-1.5 sm:leading-[1.5] text-[var(--ink)] sm:mt-3 ${section.ordered ? "list-decimal" : "list-disc"}`}
                                >
                                  {section.list.map((item) => (
                                    <li key={item}>{item}</li>
                                  ))}
                                </ListTag>,
                              ]
                            : []),
                        ],
                        [...section.paragraphs.map((paragraph) => paragraph.trimEnd().endsWith(":")), false],
                      )}
                    />
                  </section>
                ),
              };
            }),
            {
              key: "suite",
              title: "Pour continuer",
              content: (
                <section className="panel flex flex-col gap-3">
                  <h2 className="text-lg font-bold text-[var(--ink)]">Pour continuer</h2>
                  {guide.links.map((link, index) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`${index === 0 ? "primary-button" : "secondary-button"} text-center`}
                    >
                      {link.label} →
                    </Link>
                  ))}
                </section>
              ),
            },
            // Écran à part : la liste grandit avec chaque guide (elle faisait
            // déborder « Pour continuer » sur téléphone).
            ...(others.length
              ? [
                  {
                    key: "autres",
                    title: "Autres guides",
                    content: (
                      <section className="panel">
                        <h2 className="text-lg font-bold text-[var(--ink)]">Autres guides</h2>
                        <ul className="mt-2 flex flex-col gap-1.5">
                          {others.map((other) => (
                            <li key={other.slug}>
                              <Link href={`/guides/${other.slug}`} title={other.title} className="link-button text-sm!">
                                {other.title.split(" : ")[0]}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </section>
                    ),
                  },
                ]
              : []),
          ]}
        />
      </article>
    </main>
  );
}

// Rattache chaque bloc qui annonce la suite (« : ») au bloc suivant.
function groupAnnouncements(blocks: ReactNode[], announces: boolean[]): ReactNode[] {
  const grouped: ReactNode[] = [];
  blocks.forEach((block, index) => {
    if (index > 0 && announces[index - 1]) {
      grouped[grouped.length - 1] = (
        <div key={`groupe-${index}`}>
          {grouped[grouped.length - 1]}
          {block}
        </div>
      );
    } else {
      grouped.push(block);
    }
  });
  return grouped;
}
