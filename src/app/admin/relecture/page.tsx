import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";

import { isAdminEmail } from "@/lib/admin/usage-stats";
import { auth } from "@/lib/auth/auth";
import { COURSES } from "@/lib/course/courses";
import { type LessonExample, stripMarks } from "@/lib/course/lessons";

export const metadata: Metadata = { title: "Relecture des cours · Admin" };

// Tout le contenu écrit d'un cours, en texte simple, pour une relecture par une
// personne de bon niveau (N3 et plus) : à imprimer ou enregistrer en PDF
// depuis le navigateur. Propriétaire seulement.
function Example({ example }: { example: LessonExample }) {
  return (
    <li>
      <span lang="ja">{stripMarks(example.ja)}</span>
      {example.reading ? <span className="text-[var(--muted)]"> ({stripMarks(example.reading)})</span> : null} →{" "}
      {stripMarks(example.fr)}
    </li>
  );
}

export default async function ReviewPage({ searchParams }: PageProps<"/admin/relecture">) {
  const session = await auth.api.getSession({ headers: await headers() }).catch(() => null);
  if (!session || !isAdminEmail(session.user.email)) {
    notFound();
  }

  const { cours } = await searchParams;
  const course = COURSES.find((candidate) => candidate.id === cours) ?? COURSES[0];

  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 text-sm leading-6 text-[var(--ink)]">
        <header className="print:hidden">
          <h1 className="text-[var(--ink)]">Relecture&nbsp;: {course.title}</h1>
          <p className="mt-2 text-[var(--muted)]">
            Pour une personne de niveau N3 ou plus&nbsp;: vérifier japonais, lectures, traductions et réponses des QCM.
            Ctrl + P pour enregistrer en PDF.
          </p>
          <p className="mt-2 flex flex-wrap gap-2">
            {COURSES.map((candidate) => (
              <Link key={candidate.id} href={`/admin/relecture?cours=${candidate.id}`} className="chip">
                {candidate.title}
              </Link>
            ))}
          </p>
        </header>

        <h1 className="hidden print:block">{course.title}</h1>
        {course.lessons.map((lesson) => (
          <article key={lesson.id} className="break-inside-avoid-page border-t border-[var(--line)] pt-3">
            <h2 className="text-lg font-bold">
              Leçon {lesson.number} · {stripMarks(lesson.title)}
            </h2>
            {lesson.sections.map((section) => (
              <section key={section.title} className="mt-2">
                <h3 className="font-semibold">{stripMarks(section.title)}</h3>
                {section.formula ? <p lang="ja">Règle&nbsp;: {stripMarks(section.formula)}</p> : null}
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{stripMarks(paragraph)}</p>
                ))}
                {section.examples?.length ? (
                  <ul className="list-disc pl-5">
                    {section.examples.map((example) => (
                      <Example key={example.ja} example={example} />
                    ))}
                  </ul>
                ) : null}
                {section.tip ? <p>Piège&nbsp;: {stripMarks(section.tip)}</p> : null}
              </section>
            ))}
            {lesson.vocabulary?.length ? (
              <section className="mt-2">
                <h3 className="font-semibold">Vocabulaire</h3>
                <ul className="list-disc pl-5">
                  {lesson.vocabulary.map((word) => (
                    <Example key={word.ja} example={word} />
                  ))}
                </ul>
              </section>
            ) : null}
            {lesson.keyPoints?.length ? (
              <section className="mt-2">
                <h3 className="font-semibold">À retenir</h3>
                <ul className="list-disc pl-5">
                  {lesson.keyPoints.map((point) => (
                    <li key={point}>{stripMarks(point)}</li>
                  ))}
                </ul>
              </section>
            ) : null}
            {lesson.exercise.kind === "reading" ? (
              <section className="mt-2">
                <h3 className="font-semibold">Texte de lecture</h3>
                <p lang="ja">{lesson.exercise.text}</p>
                <p>Traduction&nbsp;: {lesson.exercise.translation}</p>
              </section>
            ) : null}
            {lesson.exercise.kind === "lesson-qcm" ||
            (lesson.exercise.kind === "reading" && lesson.exercise.questions) ? (
              <section className="mt-2">
                <h3 className="font-semibold">QCM (bonne réponse en premier)</h3>
                <ol className="list-decimal pl-5">
                  {(lesson.exercise.questions ?? []).map((question) => (
                    <li key={question.fr}>
                      {question.fr} — <strong lang="ja">{question.answer}</strong>
                      <span className="text-[var(--muted)]"> · pièges&nbsp;: {question.wrong.join(" / ")}</span>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
            {lesson.writing ? (
              <section className="mt-2">
                <h3 className="font-semibold">À écrire en japonais (réponses acceptées)</h3>
                <ol className="list-decimal pl-5">
                  {lesson.writing.questions.map((question) => (
                    <li key={question.fr}>
                      {question.fr} — <span lang="ja">{question.answers.join(" / ")}</span>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
          </article>
        ))}
      </div>
    </main>
  );
}
