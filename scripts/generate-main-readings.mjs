// Régénère src/lib/kanji/data/main-readings.json : pour chaque kanji JLPT, la
// lecture on'yomi principale et la lecture kun'yomi courante, affichées sur
// les cartes de kanji (à la place de toutes les lectures, rares comprises).
//
// Usage : node scripts/generate-main-readings.mjs   (Node 24 : lit les .ts)
//
// - kun : celle dont le mot (kanji + okurigana, ex. 食べる pour た.べる) a le
//   niveau JLPT le plus facile ; sinon la première sans préfixe/suffixe (-).
// - on : celle qui revient le plus, à la place du kanji, dans les lectures
//   des mots courants qui le contiennent (kanji-words.json) ; sinon la première.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { JLPT_WORDS } from "../src/lib/difficulty/jlpt-vocabulary.ts";
import { KANJI_DATA } from "../src/lib/kanji/jlpt-kanji-data.ts";

const here = path.dirname(fileURLToPath(import.meta.url));
const KANJI_WORDS = JSON.parse(
  fs.readFileSync(path.join(here, "..", "src", "lib", "kanji", "data", "kanji-words.json"), "utf8"),
);
const LEVEL_RANK = { N5: 0, N4: 1, N3: 2, N2: 3, N1: 4 };
const ALL_WORDS = [
  ...new Map(
    Object.values(KANJI_WORDS)
      .flat()
      .map(([word, reading]) => [word, [word, reading]]),
  ).values(),
];

const toHiragana = (text) => text.replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));

// Kun tirée des mots courants du kanji : le kanji seul ou suivi de ses
// okurigana (行く / いく → い.く), lecture qui n'est pas un on'yomi. Les données
// KANJIDIC du site ne gardent que trois kun (行 : seulement des suffixes).
function kunFromCommonWords(kanji, on) {
  const onReadings = new Set(on.map(toHiragana));
  let best = null;
  let bestRank = Infinity;
  for (const [word, reading] of KANJI_WORDS[kanji] ?? []) {
    if (word !== kanji && !new RegExp(`^${kanji}[ぁ-ゖ]+$`).test(word)) continue;
    const okurigana = word.slice(kanji.length);
    if (!reading.endsWith(okurigana) || reading.length <= okurigana.length) continue;
    const stem = reading.slice(0, reading.length - okurigana.length);
    if (onReadings.has(stem)) continue;
    const rank = LEVEL_RANK[JLPT_WORDS[word]] ?? 5;
    if (rank < bestRank) {
      best = okurigana ? `${stem}.${okurigana}` : stem;
      bestRank = rank;
    }
  }
  return best;
}

function mainKun(kanji, kun, on) {
  const fromWords = kunFromCommonWords(kanji, on);
  if (fromWords) return fromWords;
  // Sans préfixe/suffixe (-), et pas une lecture on (気 : « き » est son on'yomi).
  const onReadings = new Set(on.map(toHiragana));
  const candidates = kun.filter((reading) => !reading.includes("-") && !onReadings.has(reading.replace(".", "")));
  let best = null;
  let bestRank = Infinity;
  for (const reading of candidates) {
    const okurigana = reading.includes(".") ? reading.slice(reading.indexOf(".") + 1) : "";
    const rank = LEVEL_RANK[JLPT_WORDS[kanji + okurigana]] ?? Infinity;
    // À égalité, la plus longue (十 : とお plutôt que そ).
    if (rank < bestRank || (rank === bestRank && best !== null && reading.length > best.length)) {
      best = reading;
      bestRank = rank;
    }
  }
  return best ?? candidates[0] ?? null;
}

function mainOn(kanji, on) {
  if (on.length <= 1) return on[0] ?? null;
  // Lecture à la place du kanji : au début quand il ouvre le mot (大学 →
  // だい…), à la fin quand il le termine (毎日 → …にち). Une simple recherche
  // dans la lecture comptait aussi « たい » dans たいせつ.
  const words = ALL_WORDS.filter(([word]) => word.length > 1 && word.includes(kanji));
  let best = on[0];
  let bestCount = 0;
  for (const candidate of on) {
    const hiragana = toHiragana(candidate);
    // Pondéré par la facilité du mot : 毎日 (N5) pèse plus que 翌日 (N2).
    const count = words
      .filter(
        ([word, reading]) =>
          (word.startsWith(kanji) && reading.startsWith(hiragana)) ||
          (word.endsWith(kanji) && reading.endsWith(hiragana)),
      )
      .reduce((sum, [word]) => sum + 5 - (LEVEL_RANK[JLPT_WORDS[word]] ?? 4), 0);
    if (count > bestCount) {
      best = candidate;
      bestCount = count;
    }
  }
  return best;
}

const result = {};
for (const [kanji, entry] of Object.entries(KANJI_DATA)) {
  const on = mainOn(kanji, entry.on);
  const kun = mainKun(kanji, entry.kun, entry.on);
  result[kanji] = { ...(on ? { on } : {}), ...(kun ? { kun } : {}) };
}

const output = path.join(here, "..", "src", "lib", "kanji", "data", "main-readings.json");
fs.writeFileSync(output, `${JSON.stringify(result, null, 2)}\n`);
console.log(`${Object.keys(result).length} kanji écrits dans ${path.relative(process.cwd(), output)}`);
