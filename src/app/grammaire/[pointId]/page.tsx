import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SectionExamples, SectionRule, SectionRuleContent, SectionTip } from "@/components/lesson-view";
import { ScreenPager } from "@/components/paged-list";
import { COURSES } from "@/lib/course/courses";
import { type LessonExample, type LessonSection, stripMarks } from "@/lib/course/lessons";
import { GRAMMAR_POINT_DETAILS } from "@/lib/grammar/point-details";
import { lessonSectionFor } from "@/lib/grammar/point-sections";
import { grammarPoints } from "@/lib/grammar/points";
import { jlptBadgeClass } from "@/lib/jlpt-badge";
import { JsonLd, breadcrumbJsonLd, grammarPointJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return grammarPoints.map((point) => ({ pointId: point.id }));
}

export async function generateMetadata({ params }: PageProps<"/grammaire/[pointId]">): Promise<Metadata> {
  const { pointId } = await params;
  const point = grammarPoints.find((candidate) => candidate.id === pointId);
  return point
    ? pageMetadata({
        title: `${point.pattern} : ${point.meaning} (grammaire japonaise ${point.level}) · MoriWords`,
        description: `${point.level} · ${point.explanation}`,
        path: `/grammaire/${point.id}`,
      })
    : { title: "Grammaire · MoriWords" };
}

// Un point de grammaire au format des leçons : la règle en encadré, les
// exemples avec la partie importante en couleur, lecture et romaji, le piège,
// puis la leçon du cours qui l'enseigne et l'exercice.
export default async function GrammarPointPage({ params }: PageProps<"/grammaire/[pointId]">) {
  const { pointId } = await params;
  const point = grammarPoints.find((candidate) => candidate.id === pointId);
  if (!point) {
    notFound();
  }
  const details = GRAMMAR_POINT_DETAILS[point.id];
  const sameLevel = grammarPoints.filter((candidate) => candidate.level === point.level);
  const index = sameLevel.indexOf(point);
  const previous = sameLevel[index - 1];
  const next = sameLevel[index + 1];
  const inLesson = lessonSectionFor(point.id);
  const course = inLesson?.course ?? (details?.lessonId ? COURSES.find((candidate) => candidate.lessons.some((lesson) => lesson.id === details.lessonId)) : undefined);
  const lesson = inLesson?.lesson ?? course?.lessons.find((candidate) => candidate.id === details?.lessonId);
  // Points tirés d'une leçon : leur explication est celle de la leçon. On garde
  // ses paragraphes (avec la mise en couleur), sans la répéter plus bas.
  const fromLesson = inLesson !== undefined && stripMarks(inLesson.section.paragraphs.join(" ")) === point.explanation;
  const section = {
    title: "La règle",
    formula: details?.formula ?? point.formation,
    paragraphs: fromLesson ? inLesson.section.paragraphs : [point.explanation],
    examples: details?.examples ?? point.examples,
    tip: details?.tip,
  };
  // La partie de leçon qui enseigne le point : ses explications, son piège et
  // ses exemples, sans répéter ce que la fiche montre déjà.
  const shownExamples = new Set(section.examples.map((example) => example.ja));
  const lessonExamples = (inLesson?.section.examples ?? []).filter((example) => !shownExamples.has(example.ja));
  const lessonParagraphs = inLesson && !fromLesson ? inLesson.section.paragraphs : null;
  const lessonTip = inLesson?.section.tip && inLesson.section.tip !== section.tip ? inLesson.section.tip : undefined;

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <JsonLd
        data={[
          grammarPointJsonLd(point),
          breadcrumbJsonLd([
            { name: "Grammaire", path: "/grammaire" },
            { name: point.pattern, path: `/grammaire/${point.id}` },
          ]),
        ]}
      />
      <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:gap-6">
        <header className="fade-in-up">
          <p className="text-sm">
            <Link href="/grammaire" className="link-button text-sm!">
              ← Grammaire
            </Link>
          </p>
          <p className="mt-1 flex items-center gap-2 sm:mt-3">
            <span className={jlptBadgeClass(point.level)}>{point.level}</span>
            <span className="eyebrow">
              Point {index + 1} / {sameLevel.length}
            </span>
          </p>
          <h1 className="mt-2 text-3xl! text-[var(--ink)]" lang="ja">
            {point.pattern}
          </h1>
          <p className="mt-1 text-lg text-[var(--muted)] max-md:text-base sm:mt-2">{point.meaning}</p>
        </header>

        <ScreenPager
          label="Écrans du point de grammaire"
          desktopClassName="flex flex-col gap-6"
          screens={[
            ...ruleScreens(section),
            ...exampleScreens("examples", section.examples),
            ...(section.tip ? [{ key: "tip", title: "Piège", content: <SectionTip tip={section.tip} /> }] : []),
            ...(inLesson && lessonParagraphs
              ? [
                  {
                    key: "lesson",
                    title: "Dans la leçon",
                    content: <SectionRule section={{ title: `Dans la leçon : ${inLesson.section.title}`, paragraphs: lessonParagraphs }} number={null} />,
                  },
                ]
              : []),
            ...(lessonTip ? [{ key: "lesson-tip", title: "Piège", content: <SectionTip tip={lessonTip} /> }] : []),
            ...exampleScreens("lesson-examples", lessonExamples),
            {
              key: "further",
              title: "Pour aller plus loin",
              content: (
                <>
                  <section className="panel flex flex-col gap-3" aria-label="Pour aller plus loin">
                    <p className="font-semibold text-[var(--ink)]">Pour aller plus loin</p>
                    {course && lesson ? (
                      <Link href={`${course.basePath}/${lesson.id}`} className="primary-button text-center">
                        📖 La leçon complète&nbsp;: {course.title}, leçon {lesson.number} →
                      </Link>
                    ) : null}
                    <Link href={`/exercices/grammaire?point=${encodeURIComponent(point.id)}`} className="secondary-button text-center">
                      ✍️ S&apos;entraîner sur ce point →
                    </Link>
                  </section>
                </>
              ),
            },
          ]}
        />

        <nav className="flex flex-wrap justify-between gap-3" aria-label={`Autres points ${point.level}`}>
          {previous ? (
            <Link href={`/grammaire/${previous.id}`} className="secondary-button">
              ← <span lang="ja">{previous.pattern}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/grammaire/${next.id}`} className="secondary-button">
              <span lang="ja">{next.pattern}</span> →
            </Link>
          ) : null}
        </nav>
      </div>
    </main>
  );
}

// La règle : entière sur ordinateur ; sur téléphone, un paragraphe par écran,
// regroupés ensuite tant qu'ils tiennent (comme dans les leçons).
function ruleScreens(section: LessonSection) {
  if (section.paragraphs.length < 2) return [{ key: "rule", title: "La règle", content: <SectionRule section={section} number={null} /> }];
  return [
    { key: "rule", title: "La règle", desktopOnly: true, content: <SectionRule section={section} number={null} /> },
    ...section.paragraphs.map((paragraph, paragraphIndex) => ({
      key: `rule-${paragraphIndex}`,
      title: "La règle",
      phoneOnly: true,
      content: (
        <section className="panel">
          <SectionRuleContent section={section} number={null} paragraphs={[paragraph]} continued={paragraphIndex > 0} />
        </section>
      ),
    })),
  ];
}

// Des exemples : un seul cadre sur ordinateur ; sur téléphone, un exemple par
// écran (lecture, romaji et traduction : trois ne tenaient pas), que le
// découpage regroupe ensuite quand ils tiennent ensemble.
function exampleScreens(key: string, examples: LessonExample[]) {
  if (examples.length === 0) return [];
  return [
    { key, title: "Exemples", desktopOnly: true, content: <SectionExamples examples={examples} showRomaji /> },
    ...examples.map((example) => ({ key: `${key}-${example.ja}`, title: "Exemples", phoneOnly: true, content: <SectionExamples examples={[example]} showRomaji /> })),
  ];
}
