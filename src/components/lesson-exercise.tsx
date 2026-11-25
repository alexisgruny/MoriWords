"use client";

import Link from "next/link";
import { SignupInvite } from "@/components/signup-invite";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { JapaneseText } from "@/components/japanese-text";
import { KanaQuiz } from "@/components/kana-quiz";
import { LessonQuiz } from "@/components/lesson-quiz";
import { LessonWriting } from "@/components/lesson-writing";
import { SpeakButton } from "@/components/speak-button";
import { TranslationExercise } from "@/components/translation-exercise";
import { useFocusTrap } from "@/components/use-focus-trap";
import { authClient } from "@/lib/auth/auth-client";
import { celebrate, reportAchievement } from "@/lib/achievements/achievement-store";
import { forgetCourseStatus } from "@/lib/course/course-status";
import type { Lesson } from "@/lib/course/lessons";

// Exercice d'une leçon du parcours : compte les bonnes réponses et valide la
// leçon à l'objectif (enregistrée pour un compte connecté). Les kana se font
// sans compte ; les autres exercices passent par le serveur, donc la connexion.
// Ce que l'exercice doit savoir du cours : son adresse, et la suite une fois
// la dernière leçon validée (palier, cours suivant).
export type LessonCourseInfo = {
  basePath: string;
  title: string;
  isBeginner: boolean;
  examLevel: string;
  next: { title: string; href: string } | null;
  // Dernière leçon d'une partie du cours : l'examen de cette partie.
  partExam?: { href: string; number: number; title: string } | null;
};

export function LessonExercise({
  lesson,
  nextLesson,
  course,
}: {
  lesson: Lesson;
  nextLesson: { id: string; title: string } | null;
  course: LessonCourseInfo;
}) {
  const { data: session, isPending } = authClient.useSession();
  const [correctCount, setCorrectCount] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  // Validée pendant cette visite : une fenêtre propose la suite, au lieu d'un
  // bandeau « validée » au-dessus d'un quiz qui continue (15 / 46…).
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const savedRef = useRef(false);
  const countRef = useRef(0);
  // Leçons avec exercice écrit : QCM d'abord, puis l'écrit (étape 2).
  const [step, setStep] = useState<"main" | "writing">("main");
  const [writingCount, setWritingCount] = useState(0);
  // Bilan sur téléphone : le texte et les questions ne tiennent pas ensemble,
  // un onglet chacun (sur ordinateur, les deux restent affichés).
  const [readingView, setReadingView] = useState<"text" | "questions">("text");
  const writingCountRef = useRef(0);
  const exercise = lesson.exercise;
  const isLoggedIn = Boolean(session);

  // Déjà validée lors d'une visite précédente ?
  useEffect(() => {
    if (!isLoggedIn) {
      return;
    }
    let cancelled = false;
    void fetch("/api/course")
      .then((response) => (response.ok ? (response.json() as Promise<{ completed: string[] }>) : null))
      .then((data) => {
        if (!cancelled && data?.completed.includes(lesson.id)) {
          setIsCompleted(true);
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [isLoggedIn, lesson.id]);

  function complete() {
    setIsCompleted(true);
    setIsDialogOpen(true);
    celebrate();
    reportAchievement({ type: "lesson-completed", lessonId: lesson.id });
    if (isLoggedIn && !savedRef.current) {
      savedRef.current = true;
      void fetch("/api/course", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: lesson.id }),
      })
        // La dernière leçon validée peut retirer le parcours du menu.
        .then(() => forgetCourseStatus())
        .catch(() => undefined);
    }
  }

  function handleAnswered(correct: boolean) {
    if (!correct) {
      return;
    }
    countRef.current += 1;
    setCorrectCount(countRef.current);
    if (countRef.current === lesson.goal) {
      if (lesson.writing) {
        setStep("writing");
      } else {
        complete();
      }
    }
  }

  function handleWritten(correct: boolean) {
    if (!correct || !lesson.writing) {
      return;
    }
    writingCountRef.current += 1;
    setWritingCount(writingCountRef.current);
    if (writingCountRef.current === lesson.writing.goal) {
      complete();
    }
  }

  // Trop d'erreurs : la série repart du début, le compteur de l'étape aussi.
  function restartMain() {
    countRef.current = 0;
    setCorrectCount(0);
  }

  function restartWriting() {
    writingCountRef.current = 0;
    setWritingCount(0);
  }

  // Objectif et score de l'étape en cours.
  const isWritingStep = step === "writing" && lesson.writing !== undefined;
  const stepGoal = isWritingStep && lesson.writing ? lesson.writing.goal : lesson.goal;
  const stepCount = isWritingStep ? writingCount : correctCount;

  // Kana, QCM de leçon et lecture se corrigent dans le navigateur : sans compte.
  const needsAccount = exercise.kind !== "kana" && exercise.kind !== "reading" && exercise.kind !== "lesson-qcm";
  // Bilan sur téléphone : le score est déjà dans l'onglet « Questions ».
  const compactHeader =
    exercise.kind === "reading" && exercise.questions !== undefined && !isCompleted ? "max-md:hidden" : "";

  return (
    <section className="flex flex-col gap-3 sm:gap-4" aria-labelledby="lesson-exercise-title">
      <div className={`flex flex-wrap items-baseline justify-between gap-2 ${compactHeader}`}>
        <h2 id="lesson-exercise-title" className="text-[var(--ink)]">
          À toi de jouer
        </h2>
        {stepGoal > 0 ? (
          <p className="text-sm text-[var(--muted)]">
            {lesson.writing ? (
              <span className="mr-2 font-semibold text-[var(--accent-dark)]">
                Étape {isWritingStep ? 2 : 1} / 2 · {isWritingStep ? "écrire" : "QCM"}
              </span>
            ) : null}
            <strong className="text-[var(--ink)]">{Math.min(stepCount, stepGoal)}</strong> / {stepGoal} bonnes réponses
            <span className="hidden sm:inline">
              {lesson.writing && !isWritingStep ? " pour passer à l'écrit" : " pour valider"}
            </span>
          </p>
        ) : null}
      </div>
      {stepGoal > 0 ? (
        <div className={`h-2 overflow-hidden rounded-full bg-[var(--tint)] ${compactHeader}`} aria-hidden="true">
          <div
            className="h-full rounded-full bg-[var(--success)] transition-all"
            style={{ width: `${Math.min(100, (stepCount / stepGoal) * 100)}%` }}
          />
        </div>
      ) : null}

      {isCompleted && !isDialogOpen ? (
        // Fenêtre fermée (ou leçon validée lors d'une visite précédente) : une
        // ligne discrète, l'exercice reste au premier plan.
        <p
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--success)] bg-[var(--success-soft)] px-3 py-2 text-sm"
          role="status"
        >
          <span className="font-semibold text-[var(--ink)]">
            ✓ Leçon validée, tu peux continuer à t&apos;entraîner.
          </span>
          {nextLesson ? (
            <Link href={`${course.basePath}/${nextLesson.id}`} className="link-button text-sm!">
              Leçon suivante →
            </Link>
          ) : (
            <button type="button" onClick={() => setIsDialogOpen(true)} className="link-button text-sm!">
              Et maintenant&#8239;?
            </button>
          )}
        </p>
      ) : null}

      {isCompleted && isDialogOpen ? (
        <CompletedDialog onClose={() => setIsDialogOpen(false)}>
          <p className="text-lg font-bold text-[var(--ink)]">
            {nextLesson ? "Leçon validée ✓" : `🎉 ${course.title} terminé\u202F!`}
          </p>
          {isLoggedIn ? <p className="mt-1 text-sm text-[var(--muted)]">Elle est cochée dans ton parcours.</p> : null}
          <div className="mt-3">
            <SignupInvite
              place="lecon"
              reason="Crée un compte pour garder les leçons validées et reprendre là où tu t'es arrêté, sur tous tes appareils."
            />
          </div>
          {nextLesson ? (
            <div className="mt-4 flex flex-col gap-2">
              {/* Fin d'une partie : vérifier qu'on a compris avant d'aller plus loin. */}
              {course.partExam ? (
                <Link href={course.partExam.href} className="primary-button text-center">
                  📝 Examen de la partie {course.partExam.number} · 20 questions
                </Link>
              ) : null}
              <Link
                href={`${course.basePath}/${nextLesson.id}`}
                className={`${course.partExam ? "secondary-button" : "primary-button"} text-center`}
              >
                Leçon suivante&nbsp;: {nextLesson.title} →
              </Link>
              <button type="button" onClick={() => setIsDialogOpen(false)} className="secondary-button">
                Continuer l&apos;exercice
              </button>
            </div>
          ) : (
            // Fin du parcours : les trois suites naturelles, de la plus utile à
            // la plus ludique.
            <div className="mt-3 flex flex-col gap-2">
              <p className="text-sm text-[var(--ink)]">Et maintenant&#8239;?</p>
              {course.next ? (
                <Link href={course.next.href} className="primary-button text-center">
                  Continuer&nbsp;: {course.next.title} →
                </Link>
              ) : (
                <Link href="/" className="primary-button text-center">
                  Analyser une vraie réplique d&apos;anime →
                </Link>
              )}
              {course.partExam ? (
                <Link href={course.partExam.href} className="secondary-button text-center">
                  📝 Examen de la partie {course.partExam.number} · 20 questions
                </Link>
              ) : null}
              <Link href="/paliers" className="secondary-button text-center">
                🏅 Passer le palier {course.examLevel} (examen blanc)
              </Link>
              <Link href="/jeux" className="secondary-button text-center">
                🎮 Réviser en jouant
              </Link>
              <button type="button" onClick={() => setIsDialogOpen(false)} className="link-button mt-1 text-sm!">
                Continuer l&apos;exercice
              </button>
            </div>
          )}
        </CompletedDialog>
      ) : null}

      {isWritingStep && lesson.writing ? (
        <LessonWriting
          questions={lesson.writing.questions}
          onAnswered={handleWritten}
          goal={lesson.writing.goal}
          onRestart={restartWriting}
        />
      ) : needsAccount && !isPending && !isLoggedIn ? (
        <div className="panel text-center">
          <p className="text-[var(--ink)]">Les exercices de cette leçon demandent un compte (gratuit).</p>
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            <Link
              href={`/inscription?suivant=${encodeURIComponent(`${course.basePath}/${lesson.id}`)}`}
              className="primary-button"
            >
              Créer mon compte
            </Link>
            <Link
              href={`/connexion?suivant=${encodeURIComponent(`${course.basePath}/${lesson.id}`)}`}
              className="secondary-button"
            >
              J&apos;ai déjà un compte
            </Link>
          </div>
        </div>
      ) : exercise.kind === "kana" ? (
        <KanaQuiz
          format="choice"
          preset={{ script: exercise.script, groups: exercise.groups }}
          onAnswered={handleAnswered}
        />
      ) : exercise.kind === "lesson-qcm" ? (
        <LessonQuiz
          questions={exercise.questions}
          onAnswered={handleAnswered}
          goal={lesson.goal}
          onRestart={restartMain}
        />
      ) : exercise.kind === "grammar" ? (
        <TranslationExercise
          source="grammar"
          focusIn={exercise.patterns}
          defaultFormat="choice"
          onAnswered={handleAnswered}
        />
      ) : exercise.kind === "conjugation" ? (
        <TranslationExercise
          source="conjugation"
          focusIn={exercise.forms}
          defaultFormat="choice"
          onAnswered={handleAnswered}
        />
      ) : exercise.kind === "kanji" ? (
        <TranslationExercise
          source="kanji"
          focusIn={exercise.kanji}
          defaultFormat="choice"
          onAnswered={handleAnswered}
        />
      ) : (
        <div className="panel">
          {exercise.questions ? (
            <div className="mb-3 grid grid-cols-2 gap-1.5 md:hidden" role="group" aria-label="Partie du bilan">
              {(["text", "questions"] as const).map((view) => (
                <button
                  key={view}
                  type="button"
                  onClick={() => setReadingView(view)}
                  aria-pressed={readingView === view}
                  className={`chip justify-center ${readingView === view ? "border-[var(--accent)]! bg-[var(--accent)]! text-white!" : ""}`}
                >
                  {view === "text" ? "📖 Texte" : `❓ Questions ${Math.min(correctCount, lesson.goal)}/${lesson.goal}`}
                </button>
              ))}
            </div>
          ) : null}
          <div className={exercise.questions && readingView === "questions" ? "max-md:hidden" : undefined}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="eyebrow">Touche un mot pour son sens</p>
              <SpeakButton text={exercise.text} label="Écouter le texte" size="sm" />
            </div>
            {/* Téléphone : un long texte défile dans son cadre. */}
            <p
              tabIndex={0}
              aria-label="Texte à lire"
              className="text-xl text-[var(--ink)] max-md:max-h-[42dvh] max-md:overflow-y-auto max-md:overscroll-contain max-md:rounded-xl max-md:border max-md:border-[var(--line)] max-md:px-3 max-md:py-2 max-md:text-lg"
            >
              {isLoggedIn ? <JapaneseText text={exercise.text} interactive /> : <span lang="ja">{exercise.text}</span>}
            </p>
            {/* Avec des questions de compréhension, la traduction attend la
                fin : sinon elle donnerait les réponses. */}
            {!exercise.questions || isCompleted ? (
              <details className="mt-4 text-sm">
                <summary className="cursor-pointer font-semibold text-[var(--muted)] hover:text-[var(--ink)]">
                  Voir la traduction
                </summary>
                <p className="mt-2 text-[var(--ink)]">{exercise.translation}</p>
              </details>
            ) : null}
            {exercise.questions || isCompleted ? null : (
              <button type="button" onClick={complete} className="primary-button mt-4">
                J&apos;ai lu et compris le texte ✓
              </button>
            )}
            {exercise.questions && !isCompleted ? (
              <button
                type="button"
                onClick={() => setReadingView("questions")}
                className="primary-button mt-3 w-full md:hidden"
              >
                Répondre aux questions →
              </button>
            ) : null}
          </div>
          {/* Questions de compréhension : lire ne suffit plus, il faut avoir compris. */}
          {exercise.questions ? (
            <div className={readingView === "text" ? "mt-5 max-md:hidden" : "mt-5 max-md:mt-0"}>
              <LessonQuiz
                questions={exercise.questions}
                onAnswered={handleAnswered}
                goal={lesson.goal}
                onRestart={restartMain}
                prompt="Question sur le texte"
                choicesLang="fr"
              />
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}

// Fenêtre de fin de leçon : Échap ou un clic à côté la ferment, le premier
// choix (la leçon suivante) reçoit le focus.
function CompletedDialog({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(panelRef, true);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Une seule fois à l'ouverture : sinon le focus reviendrait à chaque rendu.
  useEffect(() => {
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={onClose}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Leçon validée"
        onClick={(event) => event.stopPropagation()}
        className="fade-in-up w-full max-w-sm rounded-2xl border border-[var(--success)] bg-[var(--paper)] p-5 shadow-xl"
      >
        {children}
      </div>
    </div>
  );
}
