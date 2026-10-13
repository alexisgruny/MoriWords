import { dayNumber } from "@/lib/daily/day-number";
import { type GrammarLevel, grammarPoints } from "@/lib/grammar/points";

type DailySentence = { ja: string; fr: string; pattern: string; level: GrammarLevel };

export { dayNumber };

// Phrase du jour : un exemple de grammaire du niveau choisi (écrit et traduit
// à la main, donc gratuit, sans Claude), le même pour tout le monde ce
// jour-là. Le pas de 7 évite deux jours de suite sur le même point.
export function dailySentence(level: GrammarLevel, date: Date): DailySentence {
  const pool = grammarPoints
    .filter((point) => point.level === level)
    .flatMap((point) => point.examples.map((example) => ({ ...example, pattern: point.pattern, level })));
  const index = (dayNumber(date) * 7) % pool.length;
  return pool[index];
}
