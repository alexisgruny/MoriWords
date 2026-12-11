import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SectionTip } from "@/components/lesson-view";
import { exampleScreens, ruleScreens } from "@/components/section-screens";
import { ScreenPager } from "@/components/paged-list";
import { SignupInvite } from "@/components/signup-invite";
import { COURSES } from "@/lib/course/courses";
import { stripMarks } from "@/lib/course/lessons";
import { GRAMMAR_POINT_DETAILS } from "@/lib/grammar/point-details";
import { lessonSectionFor } from "@/lib/grammar/point-sections";
import { grammarPoints } from "@/lib/grammar/points";
import { jlptBadgeClass } from "@/lib/jlpt-badge";
import { JsonLd, breadcrumbJsonLd, grammarPointJsonLd, pageMetadata } from "@/lib/seo";

// Points sur les particules : leur fiche renvoie au guide qui les compare.
const PARTICLE_POINTS = new Set(["n5-wa-desu", "n5-wo", "n5-ni-he", "n5-de", "n5-mo", "n5-no", "n5-ka", "n5-to"]);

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
  const course =
    inLesson?.course ??
    (details?.lessonId
      ? COURSES.find((candidate) => candidate.lessons.some((lesson) => lesson.id === details.lessonId))
      : undefined);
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
              ? ruleScreens(
                  { title: `Dans la leçon : ${inLesson.section.title}`, paragraphs: lessonParagraphs },
                  "lesson",
                  "Dans la leçon",
                )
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
                    <Link
                      href={`/exercices/grammaire?point=${encodeURIComponent(point.id)}`}
                      className="secondary-button text-center"
                    >
                      ✍️ S&apos;entraîner sur ce point →
                    </Link>
                    {PARTICLE_POINTS.has(point.id) ? (
                      <Link href="/guides/particules-japonaises" className="link-button self-center text-sm!">
                        🧭 Le guide des particules japonaises
                      </Link>
                    ) : null}
                    <SignupInvite
                      compact
                      place="grammaire"
                      reason={"T'entraîner avec des phrases corrigées et suivre ta progression ?"}
                    />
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
