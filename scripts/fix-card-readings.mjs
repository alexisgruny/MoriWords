// Corrige les lectures des cartes déjà enregistrées (voir src/lib/decks/
// dictionary-reading.ts et kanjiCardReading dans src/lib/kanji/kanji.ts) :
// - mot ajouté depuis une forme conjuguée (surface ≠ lemme) : lecture de la
//   forme du dictionnaire (食べる : たべ → たべる) ;
// - kanji seul dont la lecture est encore dans un ancien format (liste
//   complète, ou ショク · た(べる)) : le mot courant en entier puis l'on'yomi
//   (食 : たべる · ショク). Une lecture modifiée à la main n'est jamais touchée.
//
// Usage (Node 24) :
//   node scripts/fix-card-readings.mjs            simulation, n'écrit rien
//   node scripts/fix-card-readings.mjs --apply    applique les changements
// Base : DATABASE_URL de l'environnement, sinon celle de .env.

import fs from "node:fs";
import path from "node:path";

import dotenv from "dotenv";
import kuromoji from "kuromoji";
import pg from "pg";

import { KANJI_DATA } from "../src/lib/kanji/jlpt-kanji-data.ts";

const apply = process.argv.includes("--apply");
const root = process.cwd();
const databaseUrl = process.env.DATABASE_URL ?? dotenv.parse(fs.readFileSync(path.join(root, ".env"))).DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL introuvable.");
const MAIN_READINGS = JSON.parse(fs.readFileSync(path.join(root, "src/lib/kanji/data/main-readings.json"), "utf8"));

const HAN = /\p{Script=Han}/u;
const toHiragana = (text) => text.replace(/[ァ-ヶ]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60));

// Mêmes règles que kanjiCardFields (ancienne et nouvelle versions).
function oldKanjiReading(entry) {
  const readings = [...entry.on, ...entry.kun.map((reading) => reading.replace(/[.-]/g, ""))];
  return [...new Set(readings)].join("、") || null;
}
function mainReadings(kanji, entry) {
  const main = MAIN_READINGS[kanji];
  return {
    on: main?.on ?? entry.on[0],
    kun: main ? main.kun : entry.kun.find((reading) => !reading.includes("-")),
  };
}
// Format du 11/12/2026, remplacé le jour même : ショク · た(べる).
function parenthesesKanjiReading(kanji, entry) {
  const { on, kun } = mainReadings(kanji, entry);
  const kunLabel = kun?.includes(".") ? kun.replace(/\.(.+)$/, "($1)") : kun;
  return [on, kunLabel].filter(Boolean).join(" · ") || null;
}
// Format actuel : le mot courant en entier, puis l'on'yomi (たべる · ショク).
function newKanjiReading(kanji, entry) {
  const { on, kun } = mainReadings(kanji, entry);
  return [kun?.replace(".", ""), on].filter(Boolean).join(" · ") || null;
}

const tokenizer = await new Promise((resolve, reject) =>
  kuromoji
    .builder({ dicPath: path.join(root, "node_modules", "kuromoji", "dict") })
    .build((error, built) => (error ? reject(error) : resolve(built))),
);
// Même règle que dictionaryReading : le lemme seul, découpé sans reste.
function dictionaryReading(lemma) {
  if (!HAN.test(lemma)) return null;
  const tokens = tokenizer.tokenize(lemma);
  if (tokens.length === 0 || tokens.map((token) => token.surface_form).join("") !== lemma) return null;
  if (tokens.some((token) => !token.reading || token.reading === "*")) return null;
  return toHiragana(tokens.map((token) => token.reading).join(""));
}

const url = new URL(databaseUrl);
console.log(
  `Base : ${url.hostname}/${url.pathname.slice(1)} · ${apply ? "APPLICATION" : "simulation (rien n'est écrit)"}`,
);

const client = new pg.Client({ connectionString: databaseUrl });
await client.connect();
try {
  const { rows } = await client.query(`SELECT id, lemma, surface, reading FROM "Card"`);
  const changes = [];
  for (const card of rows) {
    const kanjiEntry = [...card.lemma].length === 1 ? KANJI_DATA[card.lemma] : undefined;
    if (kanjiEntry) {
      // Seulement une lecture encore dans un ancien format (jamais une lecture
      // modifiée à la main).
      if (
        card.reading === oldKanjiReading(kanjiEntry) ||
        card.reading === parenthesesKanjiReading(card.lemma, kanjiEntry)
      ) {
        const next = newKanjiReading(card.lemma, kanjiEntry);
        if (next && next !== card.reading) changes.push({ ...card, kind: "kanji", next });
      }
      continue;
    }
    if (card.surface && card.surface !== card.lemma) {
      const next = dictionaryReading(card.lemma);
      if (next && next !== card.reading) changes.push({ ...card, kind: "mot", next });
    }
  }

  for (const kind of ["mot", "kanji"]) {
    const list = changes.filter((change) => change.kind === kind);
    console.log(`\n${kind === "mot" ? "Mots (forme conjuguée)" : "Kanji seuls"} : ${list.length} carte(s)`);
    for (const change of list.slice(0, 40)) {
      console.log(`  ${change.lemma}  ${change.reading ?? "(vide)"}  →  ${change.next}`);
    }
    if (list.length > 40) console.log(`  … et ${list.length - 40} autre(s)`);
  }

  if (apply && changes.length > 0) {
    await client.query("BEGIN");
    for (const change of changes) {
      await client.query(`UPDATE "Card" SET reading = $1 WHERE id = $2`, [change.next, change.id]);
    }
    await client.query("COMMIT");
    console.log(`\n${changes.length} carte(s) mise(s) à jour.`);
  } else if (!apply) {
    console.log(`\nSimulation : ${changes.length} carte(s) seraient modifiées. Relancer avec --apply pour appliquer.`);
  }
} catch (error) {
  await client.query("ROLLBACK").catch(() => undefined);
  throw error;
} finally {
  await client.end();
}
