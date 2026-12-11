// Succès à débloquer (badges) : un petit but de plus pendant l'effort. Tout
// est calculé et gardé dans le navigateur, comme les records des jeux : ça
// marche sans compte, et une perte n'a rien de grave. Logique pure ici,
// stockage dans achievement-store.ts.

import { longestRun } from "@/lib/daily-challenge/challenge-share";

export type AchievementEvent =
  | { type: "answer"; correct: boolean; combo: number }
  | { type: "perfect-quiz" }
  | { type: "lesson-completed"; lessonId: string }
  | { type: "game-finished"; game: string; record: boolean }
  | { type: "daily-challenge"; day: number; perfect: boolean }
  | { type: "review-session"; day: number; cards: number }
  | { type: "exam-passed"; level: string };

export type AchievementStats = {
  correct: number;
  bestCombo: number;
  perfectQuizzes: number;
  lessons: string[];
  games: string[];
  records: number;
  challengeDays: number[];
  perfectChallenges: number;
  reviewDays: number[];
  cardsReviewed: number;
  examsPassed: string[];
};

export type AchievementState = { stats: AchievementStats; unlocked: Record<string, string> };

export type Achievement = {
  id: string;
  icon: string;
  title: string;
  description: string;
  // Avancement de 0 à goal, pour afficher une barre sur les succès verrouillés.
  progress: (stats: AchievementStats) => number;
  goal: number;
};

const count = (
  goal: number,
  read: (stats: AchievementStats) => number,
  base: Omit<Achievement, "progress" | "goal">,
): Achievement => ({
  ...base,
  goal,
  progress: (stats) => Math.min(goal, read(stats)),
});

export const ACHIEVEMENTS: Achievement[] = [
  count(1, (s) => s.correct, {
    id: "premier-pas",
    icon: "🌱",
    title: "Premier pas",
    description: "Donner ta première bonne réponse.",
  }),
  count(100, (s) => s.correct, {
    id: "cent-reponses",
    icon: "💯",
    title: "Cent bonnes réponses",
    description: "Cumuler 100 bonnes réponses, tous exercices confondus.",
  }),
  count(1000, (s) => s.correct, {
    id: "mille-reponses",
    icon: "🏯",
    title: "Mille bonnes réponses",
    description: "Cumuler 1 000 bonnes réponses.",
  }),
  count(5, (s) => s.bestCombo, {
    id: "combo-5",
    icon: "🔥",
    title: "En rythme",
    description: "Enchaîner 5 bonnes réponses d'affilée.",
  }),
  count(10, (s) => s.bestCombo, {
    id: "combo-10",
    icon: "⚡",
    title: "Inarrêtable",
    description: "Enchaîner 10 bonnes réponses d'affilée.",
  }),
  count(25, (s) => s.bestCombo, {
    id: "combo-25",
    icon: "🐉",
    title: "Souffle du dragon",
    description: "Enchaîner 25 bonnes réponses d'affilée.",
  }),
  count(1, (s) => s.perfectQuizzes, {
    id: "sans-faute",
    icon: "🎯",
    title: "Sans faute",
    description: "Finir un quiz de fin de partie sans une seule erreur.",
  }),
  count(10, (s) => s.perfectQuizzes, {
    id: "perfectionniste",
    icon: "💎",
    title: "Perfectionniste",
    description: "Réussir 10 quiz de fin de partie sans faute.",
  }),
  count(1, (s) => s.lessons.length, {
    id: "premiere-lecon",
    icon: "📖",
    title: "Première leçon",
    description: "Valider une leçon.",
  }),
  count(10, (s) => s.lessons.length, {
    id: "dix-lecons",
    icon: "🎓",
    title: "Élève assidu·e",
    description: "Valider 10 leçons différentes.",
  }),
  count(30, (s) => s.lessons.length, {
    id: "trente-lecons",
    icon: "🏆",
    title: "Grand·e érudit·e",
    description: "Valider 30 leçons différentes.",
  }),
  count(1, (s) => s.games.length, {
    id: "premier-jeu",
    icon: "🎮",
    title: "À toi de jouer",
    description: "Finir une partie d'un mini-jeu.",
  }),
  count(5, (s) => s.games.length, {
    id: "touche-a-tout",
    icon: "🎲",
    title: "Touche-à-tout",
    description: "Finir une partie dans 5 mini-jeux différents.",
  }),
  count(1, (s) => s.challengeDays.length, {
    id: "premier-defi",
    icon: "📅",
    title: "Défi relevé",
    description: "Finir un défi du jour.",
  }),
  count(1, (s) => s.perfectChallenges, {
    id: "defi-parfait",
    icon: "🌸",
    title: "Journée parfaite",
    description: "Faire 10 / 10 au défi du jour.",
  }),
  count(7, (s) => longestRun(s.challengeDays), {
    id: "defi-semaine",
    icon: "🗓️",
    title: "Une semaine sans faillir",
    description: "Faire le défi du jour 7 jours de suite.",
  }),
  count(1, (s) => s.reviewDays.length, {
    id: "premiere-revision",
    icon: "🗂️",
    title: "Mémoire en marche",
    description: "Terminer une séance de révision de tes cartes.",
  }),
  count(100, (s) => s.cardsReviewed, {
    id: "cent-cartes",
    icon: "🃏",
    title: "Cent cartes",
    description: "Réviser 100 cartes au total.",
  }),
  count(7, (s) => longestRun(s.reviewDays), {
    id: "revision-semaine",
    icon: "🧠",
    title: "Régularité",
    description: "Réviser tes cartes 7 jours de suite.",
  }),
  count(1, (s) => s.examsPassed.length, {
    id: "premier-palier",
    icon: "🏅",
    title: "Premier palier",
    description: "Réussir un examen blanc (un palier).",
  }),
  count(1, (s) => (s.examsPassed.some((level) => ["N3", "N2", "N1"].includes(level)) ? 1 : 0), {
    id: "palier-n3",
    icon: "🎌",
    title: "Cap du N3",
    description: "Réussir le palier N3, N2 ou N1.",
  }),
  count(5, (s) => s.examsPassed.length, {
    id: "tous-paliers",
    icon: "👑",
    title: "Du N5 au N1",
    description: "Réussir les cinq paliers.",
  }),
  count(1, (s) => s.records, {
    id: "record",
    icon: "🥇",
    title: "Record battu",
    description: "Battre ton propre record dans un mini-jeu.",
  }),
];

export const EMPTY_STATE: AchievementState = {
  stats: {
    correct: 0,
    bestCombo: 0,
    perfectQuizzes: 0,
    lessons: [],
    games: [],
    records: 0,
    challengeDays: [],
    perfectChallenges: 0,
    reviewDays: [],
    cardsReviewed: 0,
    examsPassed: [],
  },
  unlocked: {},
};

function updateStats(stats: AchievementStats, event: AchievementEvent): AchievementStats {
  switch (event.type) {
    case "answer":
      return event.correct
        ? { ...stats, correct: stats.correct + 1, bestCombo: Math.max(stats.bestCombo, event.combo) }
        : stats;
    case "perfect-quiz":
      return { ...stats, perfectQuizzes: stats.perfectQuizzes + 1 };
    case "lesson-completed":
      return stats.lessons.includes(event.lessonId) ? stats : { ...stats, lessons: [...stats.lessons, event.lessonId] };
    case "game-finished":
      return {
        ...stats,
        games: stats.games.includes(event.game) ? stats.games : [...stats.games, event.game],
        records: stats.records + (event.record ? 1 : 0),
      };
    case "exam-passed":
      return stats.examsPassed.includes(event.level)
        ? stats
        : { ...stats, examsPassed: [...stats.examsPassed, event.level] };
    case "review-session":
      return {
        ...stats,
        reviewDays: stats.reviewDays.includes(event.day) ? stats.reviewDays : [...stats.reviewDays, event.day],
        cardsReviewed: stats.cardsReviewed + event.cards,
      };
    case "daily-challenge":
      return stats.challengeDays.includes(event.day)
        ? stats
        : {
            ...stats,
            challengeDays: [...stats.challengeDays, event.day],
            perfectChallenges: stats.perfectChallenges + (event.perfect ? 1 : 0),
          };
  }
}

// Applique un événement : nouvelles stats, et les succès qu'il vient de débloquer.
export function applyEvent(
  state: AchievementState,
  event: AchievementEvent,
  now: Date = new Date(),
): { state: AchievementState; newlyUnlocked: Achievement[] } {
  const stats = updateStats(state.stats, event);
  const newlyUnlocked = ACHIEVEMENTS.filter(
    (achievement) => !state.unlocked[achievement.id] && achievement.progress(stats) >= achievement.goal,
  );
  const unlocked = { ...state.unlocked };
  for (const achievement of newlyUnlocked) unlocked[achievement.id] = now.toISOString();
  return { state: { stats, unlocked }, newlyUnlocked };
}

// Relit un état stocké en tolérant un contenu abîmé ou d'une ancienne version.
export function parseState(raw: string | null): AchievementState {
  try {
    const parsed: unknown = JSON.parse(raw ?? "null");
    if (!parsed || typeof parsed !== "object") return EMPTY_STATE;
    const candidate = parsed as Partial<AchievementState>;
    const stats = { ...EMPTY_STATE.stats, ...(candidate.stats ?? {}) };
    if (
      !Array.isArray(stats.lessons) ||
      !Array.isArray(stats.games) ||
      !Array.isArray(stats.challengeDays) ||
      !Array.isArray(stats.reviewDays) ||
      !Array.isArray(stats.examsPassed)
    )
      return EMPTY_STATE;
    return { stats, unlocked: candidate.unlocked && typeof candidate.unlocked === "object" ? candidate.unlocked : {} };
  } catch {
    return EMPTY_STATE;
  }
}

// Message d'encouragement pour un combo, aux paliers seulement (sinon rien).
export function comboMessage(combo: number): string | null {
  if (combo === 3) return "Bien lancé !";
  if (combo === 5) return "En rythme !";
  if (combo === 10) return "Inarrêtable !";
  if (combo > 10 && combo % 10 === 0) return `${combo} d'affilée, incroyable !`;
  return null;
}
