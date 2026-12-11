"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";

import { ScreenPager } from "@/components/paged-list";
import { authClient } from "@/lib/auth/auth-client";

type LessonSummary = {
  id: string;
  number: number;
  title: string;
  minutes: number;
  summary: string;
  kanji?: string[];
};
type CoursePart = { title: string; lessonIds: string[] };

// Liste des leçons avec leur état (validée ✓, prochaine à faire) pour un
// compte connecté ; sans compte, la liste simple.
// basePath : adresse du cours (/parcours pour le débutant, /lecons/n4…).
// parts : leçons regroupées sous des titres de partie (cours N5).
// intro : en-tête de la page (titre, programme), premier écran sur téléphone.
// examLevel : niveau du cours (N5…) ; chaque partie finit par son examen.
export function CourseOverview({
  lessons,
  basePath = "/parcours",
  parts,
  intro,
  examLevel,
}: {
  lessons: LessonSummary[];
  basePath?: string;
  parts?: CoursePart[];
  intro?: ReactNode;
  examLevel?: string;
}) {
  const { data: session } = authClient.useSession();
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  // Résultat de chaque examen de partie (compte connecté).
  const [partScores, setPartScores] = useState<Map<string, PartScore>>(new Map());
  const isLoggedIn = Boolean(session);

  useEffect(() => {
    if (!isLoggedIn) {
      return;
    }
    let cancelled = false;
    void fetch("/api/course")
      .then((response) => (response.ok ? (response.json() as Promise<{ completed: string[] }>) : null))
      .then((data) => {
        if (!cancelled && data) {
          setCompleted(new Set(data.completed));
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [isLoggedIn]);

  useEffect(() => {
    if (!isLoggedIn || !examLevel) {
      return;
    }
    let cancelled = false;
    void fetch("/api/exams")
      .then((response) =>
        response.ok
          ? (response.json() as Promise<{ levels: { level: string; parts?: (PartScore & { id: string })[] }[] }>)
          : null,
      )
      .then((data) => {
        const parts = data?.levels.find((status) => status.level === examLevel)?.parts ?? [];
        if (!cancelled) setPartScores(new Map(parts.map((part) => [part.id, part])));
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [isLoggedIn, examLevel]);

  const nextId = lessons.find((lesson) => !completed.has(lesson.id))?.id;
  const doneCount = lessons.filter((lesson) => completed.has(lesson.id)).length;
  const kanjiTotal = new Set(lessons.flatMap((lesson) => lesson.kanji ?? [])).size;
  const kanjiSeen = new Set(
    lessons.filter((lesson) => completed.has(lesson.id)).flatMap((lesson) => lesson.kanji ?? []),
  ).size;
  // Sans parties (parcours débutant) : par groupes de cinq leçons.
  const groups = parts
    ? parts.map((part, index) => ({
        title: `Partie ${index + 1} · ${part.title}`,
        lessons: lessons.filter((lesson) => part.lessonIds.includes(lesson.id)),
        examId: examLevel ? `${examLevel}-p${index + 1}` : null,
      }))
    : Array.from({ length: Math.ceil(lessons.length / 5) }, (_, index) => ({
        title: `Leçons ${index * 5 + 1} à ${Math.min(lessons.length, index * 5 + 5)}`,
        lessons: lessons.slice(index * 5, index * 5 + 5),
        examId: null,
      }));

  // La carte de progression mène à la prochaine leçon : on a envie de toucher
  // la carte, et le bouton « Suivant » du bas ne fait que changer d'écran.
  const nextLesson = lessons.find((lesson) => lesson.id === nextId) ?? lessons[0];
  const cta = nextLesson ? (
    <span className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-[var(--accent)] px-4 py-2.5 font-semibold text-white">
      <span className="min-w-0">
        {doneCount === 0 ? "Commencer" : doneCount === lessons.length ? "Revoir" : "Continuer"} : leçon{" "}
        {nextLesson.number}
        <span className="block text-sm font-normal">{nextLesson.title}</span>
      </span>
      <span aria-hidden="true">→</span>
    </span>
  ) : null;

  const progress = !isLoggedIn ? (
    nextLesson ? (
      <Link href={`${basePath}/${nextLesson.id}`} className="block [&>span]:mt-0!">
        {cta}
      </Link>
    ) : null
  ) : (
    <Link href={`${basePath}/${nextLesson?.id ?? ""}`} className="panel block transition hover:border-[var(--accent)]">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-semibold text-[var(--ink)]">Ta progression</p>
        <p className="text-sm text-[var(--muted)]">
          <strong className="text-[var(--ink)]">{doneCount}</strong> / {lessons.length} leçons
        </p>
      </div>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--tint)]" aria-hidden="true">
        <div
          className="h-full rounded-full bg-[var(--success)]"
          style={{ width: `${(doneCount / lessons.length) * 100}%` }}
        />
      </div>
      {kanjiTotal > 0 ? (
        <p className="mt-2 text-sm text-[var(--muted)]">
          Kanji appris&nbsp;: <strong className="text-[var(--ink)]">{kanjiSeen}</strong> / {kanjiTotal}
        </p>
      ) : null}
      {cta}
    </Link>
  );

  // Sur téléphone : l'en-tête et la progression, puis une partie par écran.
  const screens = [
    ...(intro || progress
      ? [
          {
            key: "intro",
            title: "Présentation",
            content: (
              <>
                {intro}
                {progress}
              </>
            ),
          },
        ]
      : []),
    ...groups.map((group) => ({
      key: group.title,
      title: group.title,
      content: (
        <section className="flex flex-col gap-3" aria-label={group.title}>
          <h2 className="mt-2 text-lg! text-[var(--ink)]">{group.title}</h2>
          <ol className="flex flex-col gap-2 sm:gap-3">
            {group.lessons.map((lesson) => {
              const isDone = completed.has(lesson.id);
              const isNext = isLoggedIn && lesson.id === nextId;
              return (
                <li key={lesson.id}>
                  <Link
                    href={`${basePath}/${lesson.id}`}
                    className={`token-card mb-0! flex items-center gap-3 py-2.5! transition hover:border-[var(--accent)] sm:gap-4 sm:py-4! ${
                      isNext ? "border-[var(--accent)]! shadow-[0_0_0_1px_var(--accent)]" : ""
                    }`}
                  >
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold sm:h-10 sm:w-10 ${
                        isDone ? "bg-[var(--success)] text-white" : "bg-[var(--tint)] text-[var(--ink)]"
                      }`}
                      aria-hidden="true"
                    >
                      {isDone ? "✓" : lesson.number}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug text-[var(--ink)]">{lesson.title}</span>
                      <span className="hidden text-sm text-[var(--muted)] sm:block">{lesson.summary}</span>
                    </span>
                    <span className="shrink-0 text-xs text-[var(--muted)]">
                      {isDone ? "validée" : isNext ? "à faire" : `${lesson.minutes} min`}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
          {group.examId ? (
            // Après les leçons de la partie : vérifier qu'on a compris (20 questions).
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Link href={`/paliers?examen=${group.examId}`} className="secondary-button text-sm!">
                📝 Examen de la partie · 20 questions
              </Link>
              <PartScoreBadge score={partScores.get(group.examId)} />
            </p>
          ) : null}
        </section>
      ),
    })),
  ];

  return <ScreenPager screens={screens} label="Parties du cours" />;
}

type PartScore = { passed: boolean; bestScore: number | null; total: number | null };

// « ✓ Réussi : 18/20 » ou « Meilleur score : 12/20 », rien si pas encore tenté.
function PartScoreBadge({ score }: { score: PartScore | undefined }) {
  if (!score || score.bestScore === null) {
    return null;
  }
  return (
    <span className={`text-sm ${score.passed ? "font-semibold text-[var(--success-dark)]" : "text-[var(--muted)]"}`}>
      {score.passed ? "✓ Réussi" : "Meilleur score"}&nbsp;: {score.bestScore}/{score.total}
    </span>
  );
}
