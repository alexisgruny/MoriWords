import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { LessonView } from "@/components/lesson-view";
import { COURSES, findCourse } from "@/lib/course/courses";
import { JsonLd, breadcrumbJsonLd, lessonJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return COURSES.filter((course) => course.id !== "debutant").flatMap((course) =>
    course.lessons.map((lesson) => ({ courseId: course.id, lessonId: lesson.id })),
  );
}

export async function generateMetadata({ params }: PageProps<"/lecons/[courseId]/[lessonId]">): Promise<Metadata> {
  const { courseId, lessonId } = await params;
  const course = findCourse(courseId);
  const lesson = course?.lessons.find((candidate) => candidate.id === lessonId);
  return course && lesson
    ? pageMetadata({
        title: `${lesson.title} · ${course.title} de japonais · MoriWords`,
        description: lesson.summary,
        path: `${course.basePath}/${lesson.id}`,
      })
    : { title: "Leçons · MoriWords" };
}

// Une leçon d'un cours de niveau (N4…).
export default async function CourseLessonPage({ params }: PageProps<"/lecons/[courseId]/[lessonId]">) {
  const { courseId, lessonId } = await params;
  const course = findCourse(courseId);
  const lesson = course?.lessons.find((candidate) => candidate.id === lessonId);
  if (!course || !lesson) {
    notFound();
  }
  if (course.id === "debutant") {
    redirect(`${course.basePath}/${lesson.id}`);
  }
  return (
    <>
      <JsonLd
        data={[
          lessonJsonLd(course, lesson),
          breadcrumbJsonLd([
            { name: "Leçons", path: "/lecons" },
            { name: course.title, path: course.basePath },
            { name: lesson.title, path: `${course.basePath}/${lesson.id}` },
          ]),
        ]}
      />
      <LessonView lesson={lesson} course={course} />
    </>
  );
}
