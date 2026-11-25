import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SectionTip } from "@/components/lesson-view";
import { PagedBlocks, ScreenPager } from "@/components/paged-list";
import { exampleScreens, ruleScreens } from "@/components/section-screens";
import { SpeakButton } from "@/components/speak-button";
import { conjugationFormPath, conjugationTable, findConjugationForm } from "@/lib/conjugation/form-pages";
import { lessonSectionForForm } from "@/lib/conjugation/form-sections";
import { conjugationForms } from "@/lib/conjugation/forms";
import { jlptBadgeClass } from "@/lib/jlpt-badge";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

// Page d'une forme de conjugaison : règle de formation, explication, exemples
// et tableau sur des mots courants (conjugueur local, sans IA).
export function generateStaticParams() {
  return conjugationForms.map((form) => ({ formId: form.id }));
}

export async function generateMetadata({ params }: PageProps<"/conjugaison/[formId]">): Promise<Metadata> {
  const form = findConjugationForm((await params).formId);
  if (!form) return { title: "Conjugaison · MoriWords" };
  return pageMetadata({
    title: `${form.name}\u00A0: conjugaison japonaise ${form.level} · MoriWords`,
    description: `${form.explanation} Formation\u00A0: ${form.formation}`.slice(0, 300),
    path: conjugationFormPath(form.id),
  });
}

export default async function ConjugationFormPage({ params }: PageProps<"/conjugaison/[formId]">) {
  const form = findConjugationForm((await params).formId);
  if (!form) {
    notFound();
  }
  const table = conjugationTable(form.id);
  const index = conjugationForms.findIndex((candidate) => candidate.id === form.id);
  const previous = index > 0 ? conjugationForms[index - 1] : null;
  const next = index < conjugationForms.length - 1 ? conjugationForms[index + 1] : null;
  // La partie de leçon qui enseigne la forme : ses explications, son piège et
  // ses exemples lus et traduits, en plus du tableau.
  const inLesson = lessonSectionForForm(form.id);

  const tableRows =
    table?.kind === "verbes"
      ? table.rows.map((row) => (
          <div
            key={row.base}
            className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line)] px-3 py-2"
          >
            <span className="min-w-0">
              <span className="text-[var(--ink)]" lang="ja">
                {row.base}
              </span>
              <span className="ml-1 text-xs text-[var(--muted)]">
                {row.meaning} · {row.group}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-1">
              <span className="text-lg font-semibold text-[var(--accent-dark)]" lang="ja">
                {row.form}
              </span>
              <SpeakButton text={row.form} label={`Écouter ${row.form}`} size="sm" />
            </span>
          </div>
        ))
      : table?.kind === "adjectifs"
        ? table.rows.map((row) => (
            <div key={row.base} className="rounded-xl border border-[var(--line)] px-3 py-2">
              <p className="text-[var(--ink)]">
                <span lang="ja">{row.base}</span> <span className="text-xs text-[var(--muted)]">({row.meaning})</span>
              </p>
              <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                {row.forms.map((value, column) => (
                  <span key={value}>
                    <span className="text-xs text-[var(--muted)]">{table.headers[column]} : </span>
                    <span className="font-semibold text-[var(--accent-dark)]" lang="ja">
                      {value}
                    </span>
                  </span>
                ))}
              </p>
            </div>
          ))
        : [];

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: form.name,
            description: form.explanation,
            url: `${SITE_URL}${conjugationFormPath(form.id)}`,
            inLanguage: "fr",
            learningResourceType: "Forme de conjugaison",
            educationalLevel: `JLPT ${form.level}`,
            isAccessibleForFree: true,
          },
          breadcrumbJsonLd([
            { name: "Conjugaison", path: "/conjugaison" },
            { name: form.name, path: conjugationFormPath(form.id) },
          ]),
        ]}
      />
      <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:gap-6">
        <header className="fade-in-up">
          <p className="text-sm">
            <Link href="/conjugaison" className="link-button text-sm!">
              ← Conjugaison
            </Link>
          </p>
          <p className="mt-1 flex items-center gap-2 sm:mt-3">
            <span className={jlptBadgeClass(form.level)}>{form.level}</span>
            <span className="eyebrow">{form.category}</span>
          </p>
          <h1 className="mt-2 text-2xl! text-[var(--ink)]">{form.name}</h1>
        </header>

        <ScreenPager
          label={`Écrans de la forme ${form.name}`}
          desktopClassName="flex flex-col gap-6"
          screens={[
            {
              key: "regle",
              title: "La règle",
              content: (
                <section className="panel">
                  <h2 className="text-lg font-bold text-[var(--ink)]">Comment la former</h2>
                  <p className="lesson-formula mt-3 text-[var(--ink)]">
                    <span className="eyebrow mr-2">Règle</span>
                    {form.formation}
                  </p>
                </section>
              ),
            },
            {
              key: "usage",
              title: "À quoi elle sert",
              content: (
                <section className="panel">
                  <h2 className="text-lg font-bold text-[var(--ink)]">À quoi elle sert</h2>
                  <p className="mt-3 leading-[1.6] text-[var(--ink)]">{form.explanation}</p>
                </section>
              ),
            },
            {
              key: "exemples",
              title: "Exemples",
              content: (
                <section className="panel">
                  <h2 className="text-lg font-bold text-[var(--ink)]">Exemples</h2>
                  <ul className="mt-3 flex flex-col gap-2">
                    {form.examples.map((example) => (
                      <li key={example.conjugated} className="border-l-2 border-[var(--accent)] pl-3">
                        <p className="flex flex-wrap items-center gap-2 text-lg text-[var(--ink)]" lang="ja">
                          {example.base} → <strong>{example.conjugated}</strong>
                          <SpeakButton text={example.conjugated} label="Écouter" size="sm" />
                        </p>
                        <p className="text-sm text-[var(--muted)]">
                          {example.reading ? <span lang="ja">{example.reading} · </span> : null}
                          {example.meaning}
                        </p>
                      </li>
                    ))}
                  </ul>
                </section>
              ),
            },
            ...(tableRows.length
              ? [
                  {
                    key: "tableau",
                    title: "Tableau",
                    content: (
                      <section className="panel">
                        <h2 className="text-lg font-bold text-[var(--ink)]">
                          {table?.kind === "verbes" ? "Avec des verbes courants" : "Avec des adjectifs courants"}
                        </h2>
                        {/* Téléphone : quelques lignes par page (la barre de l'écran les fait défiler). */}
                        <PagedBlocks
                          pageSize={table?.kind === "verbes" ? 5 : 2}
                          label="lignes"
                          className="mt-3 flex flex-col gap-2"
                          blocks={tableRows}
                        />
                      </section>
                    ),
                  },
                ]
              : []),
            ...(inLesson
              ? [
                  ...ruleScreens(
                    {
                      title: `Dans la leçon : ${inLesson.section.title}`,
                      formula: inLesson.section.formula,
                      paragraphs: inLesson.section.paragraphs,
                    },
                    "lesson",
                    "Dans la leçon",
                  ),
                  ...(inLesson.section.tip
                    ? [{ key: "lesson-tip", title: "Piège", content: <SectionTip tip={inLesson.section.tip} /> }]
                    : []),
                  ...exampleScreens("lesson-examples", inLesson.section.examples ?? []),
                ]
              : []),
            {
              key: "pratique",
              title: "S'entraîner",
              content: (
                <>
                  <section className="panel flex flex-col gap-3">
                    <h2 className="text-lg font-bold text-[var(--ink)]">S&apos;entraîner</h2>
                    <Link
                      href={`/exercices/conjugaison?forme=${encodeURIComponent(form.id)}`}
                      className="primary-button text-center"
                    >
                      ✍️ S&apos;entraîner sur cette forme →
                    </Link>
                    {inLesson ? (
                      <Link
                        href={`${inLesson.course.basePath}/${inLesson.lesson.id}`}
                        className="secondary-button text-center"
                      >
                        📖 La leçon complète&nbsp;: {inLesson.course.title}, leçon {inLesson.lesson.number} →
                      </Link>
                    ) : (
                      <Link href="/lecons" className="secondary-button text-center">
                        📖 Les cours de japonais par niveau
                      </Link>
                    )}
                    {/* Le guide qui situe la forme : keigo pour les formes de politesse. */}
                    {/sonkeigo|kenjougo/.test(form.id) ? (
                      <Link href="/guides/politesse-japonaise-keigo" className="link-button self-center text-sm!">
                        🧭 Le guide de la politesse et du keigo
                      </Link>
                    ) : (
                      <Link href="/guides/conjugaison-japonaise" className="link-button self-center text-sm!">
                        🧭 Le guide de la conjugaison japonaise
                      </Link>
                    )}
                  </section>
                  <nav className="flex flex-wrap justify-between gap-3" aria-label="Autres formes">
                    {previous ? (
                      <Link href={conjugationFormPath(previous.id)} className="secondary-button">
                        ← {previous.name}
                      </Link>
                    ) : (
                      <span />
                    )}
                    {next ? (
                      <Link href={conjugationFormPath(next.id)} className="secondary-button">
                        {next.name} →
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
