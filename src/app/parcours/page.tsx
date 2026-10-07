import type { Metadata } from "next";

import { CourseOverview } from "@/components/course-overview";
import { findCourse } from "@/lib/course/courses";
import { LESSONS } from "@/lib/course/lessons";
import { JsonLd, courseJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Apprendre le japonais pour débutant : 10 leçons gratuites · MoriWords",
  description: "10 leçons gratuites de 5 à 10 minutes pour apprendre à lire le japonais, des hiragana à ton premier texte.",
  path: "/parcours",
});

// Parcours débutant : la porte d'entrée gratuite, lisible sans compte.
export default function CoursePage() {
  const beginnerCourse = findCourse("debutant");
  return (
    <main className="flex-1 px-4 py-3 sm:px-8 sm:py-8 lg:px-12">
      {beginnerCourse ? <JsonLd data={courseJsonLd(beginnerCourse)} /> : null}
      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        <CourseOverview
          intro={
            <header className="fade-in-up">
              <p className="eyebrow">Gratuit · 10 leçons</p>
              <h1 className="mt-1 text-2xl! text-[var(--ink)] sm:text-[2.1rem]!">Parcours débutant</h1>
              <p className="mt-2 text-[var(--muted)] max-md:line-clamp-2 max-md:text-sm">
                De zéro à ton premier texte en japonais : les kana, les phrases de base, les verbes, les premiers kanji. 5 à 10 minutes par leçon, chacune
                validée par un petit exercice.
              </p>
            </header>
          }
          lessons={LESSONS.map(({ id, number, title, minutes, summary }) => ({ id, number, title, minutes, summary }))}
        />
      </div>
    </main>
  );
}
