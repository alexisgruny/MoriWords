import { COURSES } from "@/lib/course/courses";

// Une partie de leçon désignée par sa leçon et son titre (lisible, et un test
// casse si le titre change dans la leçon).
export type LessonSectionRef = { lessonId: string; section: string };

export function findLessonSection(reference: LessonSectionRef | undefined) {
  if (!reference) return undefined;
  for (const course of COURSES) {
    const lesson = course.lessons.find((candidate) => candidate.id === reference.lessonId);
    const section = lesson?.sections?.find((candidate) => candidate.title === reference.section);
    if (lesson && section) return { course, lesson, section };
  }
  return undefined;
}
