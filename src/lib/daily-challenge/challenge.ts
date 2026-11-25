import { COURSES } from "@/lib/course/courses";
import type { ChallengeItem } from "@/lib/daily-challenge/challenge-share";

// Défi du jour : 10 questions, les mêmes pour tout le monde ce jour-là, tirées
// des QCM écrits à la main des cours (débutant à N3). Aucun appel à Claude.
// Le tirage dépend seulement du numéro du jour : le serveur peut le refaire
// à l'identique à chaque requête, sans rien stocker. Côté serveur seulement
// (toutes les leçons) ; le navigateur utilise challenge-share.ts.

// Combien de questions par cours, de la plus facile à la plus difficile.
const MIX: Array<[courseId: string, label: string, count: number]> = [
  ["debutant", "Débutant", 2],
  ["n5", "N5", 3],
  ["n4", "N4", 3],
  ["n3", "N3", 2],
];

type PoolQuestion = {
  fr: string;
  answer: string;
  wrong: string[];
  level: string;
  lesson: { title: string; href: string };
};

let pools: Map<string, PoolQuestion[]> | null = null;

function poolFor(courseId: string, label: string): PoolQuestion[] {
  pools ??= new Map();
  const cached = pools.get(courseId);
  if (cached) return cached;
  const course = COURSES.find((candidate) => candidate.id === courseId);
  const pool = (course?.lessons ?? []).flatMap((lesson) =>
    lesson.exercise.kind === "lesson-qcm"
      ? lesson.exercise.questions
          .filter((question) => question.wrong.length >= 3)
          .map((question) => ({
            ...question,
            level: label,
            lesson: { title: lesson.title, href: `${course!.basePath}/${lesson.id}` },
          }))
      : [],
  );
  pools.set(courseId, pool);
  return pool;
}

// Générateur pseudo-aléatoire à graine (mulberry32) : même graine, même suite.
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(items: T[], random: () => number): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

// Empreinte d'un texte pour un jour donné (FNV-1a) : chaque question reçoit un
// « tirage » qui ne dépend que d'elle et du jour.
function hashFor(day: number, text: string): number {
  let hash = (2166136261 ^ day) >>> 0;
  for (let index = 0; index < text.length; index++) {
    hash = Math.imul(hash ^ text.charCodeAt(index), 16777619) >>> 0;
  }
  return hash;
}

// On garde, par cours, les questions au plus petit tirage du jour. Ajouter ou
// retirer d'autres questions (mise en ligne en pleine journée) ne change donc
// presque jamais le défi : il faudrait qu'une nouvelle question batte le tirage.
export function buildChallenge(day: number): ChallengeItem[] {
  const seen = new Set<string>();
  return MIX.flatMap(([courseId, label, count]) =>
    [...poolFor(courseId, label)]
      .sort((a, b) => hashFor(day, a.fr + a.answer) - hashFor(day, b.fr + b.answer))
      .filter((question) => (seen.has(question.fr) ? false : (seen.add(question.fr), true)))
      .slice(0, count)
      .map((question) => ({
        fr: question.fr,
        answer: question.answer,
        level: question.level,
        lesson: question.lesson,
        choices: seededShuffle(
          [question.answer, ...question.wrong.slice(0, 3)],
          seededRandom(hashFor(day, question.answer)),
        ),
      })),
  );
}
