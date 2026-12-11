// Génère une fois des mots d'exemple pour chaque kanji JLPT, dans
// src/lib/kanji/data/kanji-words.json : mots du vocabulaire JLPT N5 à N3 dont
// le sens français est déjà connu (jlpt-meanings.json), lecture calculée par
// kuromoji. Aucun appel à Claude. Lu par les fiches kanji et les leçons, après
// les mots écrits à la main (vocabulaire des cours, mini-jeux).
//
// Lancement : npx tsx scripts/generate-kanji-words.mts
import { mkdirSync, writeFileSync } from "node:fs";

import { JLPT_WORDS } from "../src/lib/difficulty/jlpt-vocabulary";
import { JLPT_KANJI } from "../src/lib/kanji/kanji";
import { getJapaneseTokenizer } from "../src/lib/tokenizer/japanese-tokenizer";
import JLPT_MEANINGS from "../src/lib/translation/data/jlpt-meanings.json";

const OUTPUT = "src/lib/kanji/data/kanji-words.json";
const WORDS_PER_KANJI = 3;
const LEVELS = ["N5", "N4", "N3", "N2", "N1"];
const KANA_ONLY = /^[ぁ-ゖー]+$/;

const tokenizer = getJapaneseTokenizer();
const meanings = Object.entries(JLPT_MEANINGS as Record<string, string>).filter(
  ([word]) => /[一-龯]/.test(word) && [...word].length <= 4,
);

// Lectures relues à la main : kuromoji choisit parfois une autre lecture que
// celle du sens retenu (大勢 : たいせい au lieu de おおぜい « beaucoup de monde »).
const READING_FIXES: Record<string, string> = {
  万: "まん",
  出口: "でぐち",
  土: "つち",
  大勢: "おおぜい",
  山道: "やまみち",
  後: "あと",
  木綿: "もめん",
  語: "ご",
  金: "かね",
  長: "ちょう",
  間: "あいだ",
  主: "ぬし",
  歩: "ほ",
  居る: "いる",
  過ぎる: "すぎる",
  低: "てい",
  硬: "こう",
  毛: "け",
  汚す: "よごす",
  温い: "ぬるい",
  破れる: "やぶれる",
  預ける: "あずける",
  仮名: "かな",
  通帳: "つうちょう",
  柄: "がら",
  米: "こめ",
  角: "かど",
  様: "さま",
  方: "かた",
  抱く: "だく",
  鶏肉: "とりにく",
  明後日: "あさって",
};
// Pas des mots qu'on emploie seuls.
const SKIPPED = new Set(["堅"]);

// Jours du mois (九日 : ここのか) : kuromoji les lit chiffre par chiffre.
const DAY_OF_MONTH = /^[一二三四五六七八九十]+日$/;

// Lecture du mot, seulement s'il est d'un seul tenant dans le dictionnaire de
// kuromoji : une lecture recollée morceau par morceau est trop souvent fausse.
async function readingOf(word: string): Promise<string | null> {
  if (DAY_OF_MONTH.test(word) || SKIPPED.has(word)) return null;
  if (READING_FIXES[word]) return READING_FIXES[word];
  const tokens = await tokenizer.tokenize(word);
  if (tokens.length !== 1 || tokens[0].surface !== word) return null;
  const reading = tokens.map((token) => token.reading ?? "").join("");
  return reading && KANA_ONLY.test(reading) ? reading : null;
}

// Les mots les plus faciles d'abord (niveau JLPT, puis longueur).
const levelIndex = (word: string) => LEVELS.indexOf(JLPT_WORDS[word] ?? "N1");
const result: Record<string, Array<[string, string, string]>> = {};

for (const entry of JLPT_KANJI) {
  const candidates = meanings
    .filter(([word]) => word.includes(entry.kanji))
    .sort(([a], [b]) => levelIndex(a) - levelIndex(b) || [...a].length - [...b].length);
  const words: Array<[string, string, string]> = [];
  for (const [word, meaning] of candidates) {
    if (words.length === WORDS_PER_KANJI) break;
    const reading = await readingOf(word);
    if (reading) words.push([word, reading, meaning]);
  }
  if (words.length > 0) result[entry.kanji] = words;
}

mkdirSync("src/lib/kanji/data", { recursive: true });
writeFileSync(OUTPUT, `${JSON.stringify(result)}\n`);
console.log(`${Object.keys(result).length} kanji avec des mots d'exemple, sur ${JLPT_KANJI.length}`);
