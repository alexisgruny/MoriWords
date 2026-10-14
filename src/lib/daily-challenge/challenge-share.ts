// Partie légère du défi du jour (utilisable dans le navigateur, sans les
// données des leçons) : constantes, partage du score et séries de jours.

export const CHALLENGE_SIZE = 10;

// Jour n°1 du défi (13 octobre 2026), pour numéroter les défis partagés.
export const FIRST_CHALLENGE_DAY = Math.floor(Date.UTC(2026, 9, 13) / 86_400_000);

// lesson : la leçon d'où vient la question (lien « revoir la leçon » à la
// correction). readings : lecture en kana des choix écrits en kanji.
export type ChallengeItem = {
  fr: string;
  answer: string;
  choices: string[];
  level: string;
  lesson?: { title: string; href: string };
  readings?: Record<string, string>;
};

// Texte à partager, façon Wordle : le numéro du défi, le score et une ligne de carrés.
export function shareText(day: number, results: boolean[]): string {
  const score = results.filter(Boolean).length;
  const grid = results.map((correct) => (correct ? "🟩" : "🟥")).join("");
  const flame = score === results.length ? " 🔥" : "";
  return `MoriWords · Défi du jour n°${day - FIRST_CHALLENGE_DAY + 1}\n${score}/${results.length}${flame}\n${grid}\nhttps://moriwords.com/defi`;
}

// Série de défis : jours consécutifs jusqu'à aujourd'hui (ou hier, si le défi
// du jour n'est pas encore fait : la série tient jusqu'à minuit).
export function challengeStreak(days: number[], today: number): number {
  const done = new Set(days);
  let cursor = done.has(today) ? today : today - 1;
  let streak = 0;
  while (done.has(cursor)) {
    streak += 1;
    cursor -= 1;
  }
  return streak;
}

export function longestRun(days: number[]): number {
  const sorted = [...new Set(days)].sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  sorted.forEach((day, index) => {
    run = index > 0 && day === sorted[index - 1] + 1 ? run + 1 : 1;
    best = Math.max(best, run);
  });
  return best;
}
