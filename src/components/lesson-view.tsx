import Link from "next/link";

import { LessonExercise, type LessonCourseInfo } from "@/components/lesson-exercise";
import { LessonKanaTable } from "@/components/lesson-kana-table";
import { LessonKanji } from "@/components/lesson-kanji";
import { type LessonModule, LessonPager } from "@/components/lesson-pager";
import { MarkedText } from "@/components/marked-text";
import { ModuleQuiz } from "@/components/module-quiz";
import { SpeakButton } from "@/components/speak-button";
import { type Course, nextCourse } from "@/lib/course/courses";
import { type Lesson, type LessonSection, romajiOf, stripMarks } from "@/lib/course/lessons";
import { sectionQuiz, vocabularyQuiz } from "@/lib/course/module-quiz";
import { JLPT_KANJI } from "@/lib/kanji/kanji";

// Une leçon d'un cours (parcours débutant, cours N5, N4…), module par module :
// chaque partie, les kanji, le vocabulaire, puis « À retenir » et l'exercice
// qui la valide. Les explications se lisent sans compte.
export function LessonView({ lesson, course }: { lesson: Lesson; course: Course }) {
  const next = course.lessons.find((candidate) => candidate.number === lesson.number + 1);
  const following = nextCourse(course);
  const courseInfo: LessonCourseInfo = {
    basePath: course.basePath,
    title: course.title,
    isBeginner: course.id === "debutant",
    examLevel: course.examLevel,
    next: following ? { title: following.title, href: following.basePath } : null,
  };
  const showRomaji = lesson.exercise.kind !== "kana";
  // Kanji de la leçon : sens et lectures du référentiel (page serveur).
  const lessonKanji = (lesson.kanji ?? [])
    .map((char) => JLPT_KANJI.find((entry) => entry.kanji === char))
    .filter((entry) => entry !== undefined)
    .map((entry) => ({ kanji: entry.kanji, meaning: entry.meaning, onReadings: entry.onReadings, kunReadings: entry.kunReadings }));
  // Numéros de partie seulement pour les leçons à plusieurs parties.
  const numbered = lesson.sections.length > 1;

  const modules: LessonModule[] = [
    ...lesson.sections.map((section, index) => ({
      id: `partie-${index + 1}`,
      title: stripMarks(section.title),
      content: (
        <>
          <SectionPanel section={section} number={numbered ? index + 1 : null} showRomaji={showRomaji} />
          <ModuleQuiz title="Vérifie ce que tu as retenu" items={sectionQuiz(lesson, index)} />
        </>
      ),
    })),
    ...(lessonKanji.length > 0 ? [{ id: "kanji", title: "Les kanji de la leçon", content: <LessonKanji kanji={lessonKanji} /> }] : []),
    ...(lesson.exercise.kind === "kana"
      ? [
          {
            id: "kana",
            title: "Le tableau des kana",
            content: <LessonKanaTable script={lesson.exercise.script} groups={lesson.exercise.groups} />,
          },
        ]
      : []),
    ...(lesson.vocabulary
      ? [
          {
            id: "vocabulaire",
            title: "Le vocabulaire",
            content: (
              <>
                <section className="panel" aria-labelledby="lesson-vocabulary-title">
                  <h2 id="lesson-vocabulary-title" className="text-lg font-bold text-[var(--ink)]">
                    Le vocabulaire de la leçon
                  </h2>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {courseInfo.isBeginner
                      ? "L'exercice n'utilise que ces mots : lis-les et écoute-les d'abord."
                      : "Les nouveaux mots de la leçon : lis-les et écoute-les d'abord."}
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {lesson.vocabulary.map((word) => (
                      <li key={word.ja} className="flex items-center gap-3 rounded-xl border border-[var(--line)] px-3 py-2">
                        <div className="min-w-0 flex-1">
                          <p className="text-lg font-semibold text-[var(--ink)]" lang="ja">
                            {word.ja}
                            {word.reading ? <span className="ml-2 text-sm font-normal text-[var(--muted)]">{word.reading}</span> : null}
                          </p>
                          <p className="text-sm text-[var(--accent-dark)] italic">{romajiOf(word)}</p>
                          <p className="text-sm text-[var(--muted)]">{word.fr}</p>
                        </div>
                        <SpeakButton text={word.reading ?? word.ja} label="Écouter le mot" size="sm" />
                      </li>
                    ))}
                  </ul>
                </section>
                <ModuleQuiz title="Vérifie le vocabulaire" items={vocabularyQuiz(lesson)} />
              </>
            ),
          },
        ]
      : []),
    {
      id: "exercices",
      title: lesson.keyPoints ? "À retenir et exercices" : "Exercices",
      content: (
        <>
          {lesson.keyPoints ? (
            <section className="panel border-[var(--accent)]!" aria-labelledby="lesson-key-points-title">
              <h2 id="lesson-key-points-title" className="text-lg font-bold text-[var(--ink)]">
                📌 À retenir
              </h2>
              <ul className="mt-2 flex flex-col gap-1.5">
                {lesson.keyPoints.map((point) => (
                  <li key={point} className="flex gap-2 leading-7 text-[var(--ink)]">
                    <span className="text-[var(--accent)]" aria-hidden="true">
                      •
                    </span>
                    <span>
                      <MarkedText text={point} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <LessonExercise lesson={lesson} nextLesson={next ? { id: next.id, title: next.title } : null} course={courseInfo} />
          {lesson.morePractice ? (
            <p className="text-center text-sm text-[var(--muted)]">
              Pour aller plus loin :{" "}
              <Link href={lesson.morePractice.href} className="link-button text-sm!">
                {lesson.morePractice.label} →
              </Link>
            </p>
          ) : null}
        </>
      ),
    },
  ];

  return (
    <main className="flex-1 px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        <header className="fade-in-up">
          <p className="text-sm">
            <Link href={course.basePath} className="link-button text-sm!">
              ← {course.title}
            </Link>
          </p>
          <p className="eyebrow mt-3">
            {course.level} · Leçon {lesson.number} / {course.lessons.length} · {lesson.minutes} min
          </p>
          <h1 className="mt-1 text-2xl! text-[var(--ink)] sm:text-[2.1rem]!">{lesson.title}</h1>
          <p className="mt-2 text-[var(--muted)]">{lesson.summary}</p>
        </header>

        <LessonPager modules={modules} />
      </div>
    </main>
  );
}

// Une partie de leçon (aussi utilisée par les pages de grammaire) : règle,
// explications, exemples (partie étudiée en couleur), piège à éviter.
export function SectionPanel({ section, number, showRomaji }: { section: LessonSection; number: number | null; showRomaji: boolean }) {
  return (
    <section className="panel">
      <h2 className="text-lg font-bold text-[var(--ink)]">
        {number ? <span className="mr-2 text-[var(--accent)]">{number}.</span> : null}
        <MarkedText text={section.title} />
      </h2>
      {section.formula ? (
        <p className="lesson-formula mt-3 text-[var(--ink)]" lang="ja">
          <span className="eyebrow mr-2">Règle</span>
          <MarkedText text={section.formula} />
        </p>
      ) : null}
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-3 text-[1.05rem] leading-8 text-[var(--ink)]">
          <MarkedText text={paragraph} />
        </p>
      ))}
      {section.examples ? (
        <ul className="mt-4 flex flex-col gap-2">
          {section.examples.map((example) => (
            <li key={example.ja} className="flex items-center gap-3 border-l-2 border-[var(--accent)] py-1 pl-3">
              <div className="min-w-0 flex-1">
                <p className="text-lg text-[var(--ink)]" lang="ja">
                  <MarkedText text={example.ja} />
                </p>
                {example.reading ? (
                  <p className="text-sm text-[var(--muted)]" lang="ja">
                    <MarkedText text={example.reading} />
                  </p>
                ) : null}
                {/* Leçons de kana : le romaji est déjà dans la traduction. */}
                {showRomaji ? (
                  <p className="text-sm text-[var(--accent-dark)] italic">
                    <MarkedText text={romajiOf(example)} />
                  </p>
                ) : null}
                <p className="text-sm text-[var(--muted)]">{example.fr}</p>
              </div>
              <SpeakButton text={stripMarks(example.reading ?? example.ja)} label="Écouter l'exemple" size="sm" />
            </li>
          ))}
        </ul>
      ) : null}
      {section.tip ? (
        <p className="lesson-tip mt-4 text-sm leading-6 text-[var(--ink)]">
          <span className="mr-1 font-bold">⚠️ Piège :</span>
          <MarkedText text={section.tip} />
        </p>
      ) : null}
    </section>
  );
}
