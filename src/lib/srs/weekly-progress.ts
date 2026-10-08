import { MATURE_INTERVAL_DAYS } from "@/lib/decks/card-utils";

export const PROGRESS_WEEKS = 8;
const DAY_MS = 24 * 60 * 60 * 1000;

export type WeekProgress = {
  // Fin de la semaine (glissante, la dernière se termine maintenant).
  weekEnd: string;
  // Mots « bien ancrés » à la fin de la semaine.
  mastered: number;
  reviews: number;
};

type Log = { cardId: string; interval: number; reviewedAt: Date };

// Rejoue l'historique des révisions pour savoir combien de mots étaient bien
// ancrés à la fin de chacune des dernières semaines : l'intervalle d'une carte
// à une date est celui de sa dernière révision avant cette date.
export function computeWeeklyProgress(logs: Log[], now: Date, weeks = PROGRESS_WEEKS): WeekProgress[] {
  const sorted = [...logs].sort((a, b) => a.reviewedAt.getTime() - b.reviewedAt.getTime());
  const intervals = new Map<string, number>();
  let mastered = 0;
  let index = 0;
  const result: WeekProgress[] = [];

  for (let week = weeks - 1; week >= 0; week -= 1) {
    const end = now.getTime() - week * 7 * DAY_MS;
    const start = end - 7 * DAY_MS;
    let reviews = 0;

    while (index < sorted.length && sorted[index].reviewedAt.getTime() <= end) {
      const log = sorted[index];
      const wasMastered = (intervals.get(log.cardId) ?? 0) >= MATURE_INTERVAL_DAYS;
      const isMastered = log.interval >= MATURE_INTERVAL_DAYS;
      mastered += Number(isMastered) - Number(wasMastered);
      intervals.set(log.cardId, log.interval);

      if (log.reviewedAt.getTime() > start) {
        reviews += 1;
      }
      index += 1;
    }

    result.push({ weekEnd: new Date(end).toISOString(), mastered, reviews });
  }

  return result;
}
