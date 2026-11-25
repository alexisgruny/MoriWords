// Génère une fois le sens français du vocabulaire JLPT N5 à N3 avec Claude
// Haiku, dans src/lib/translation/data/jlpt-meanings.json (lu par le
// dictionnaire local : ensuite, plus aucun appel pour ces mots, même pour les
// comptes démo).
//
// Lancement : node --env-file=.env scripts/generate-jlpt-meanings.mjs
// Reprend là où il s'était arrêté (le fichier est réécrit après chaque lot).
// Script hors application : pas de compte ni de budget en base, d'où l'appel
// direct au SDK plutôt que generateJsonFromClaude.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";

import { JLPT_WORDS } from "../src/lib/difficulty/jlpt-vocabulary.ts";
import { jlptWordVariants } from "../src/lib/translation/jlpt-word-variants.ts";

const OUTPUT = "src/lib/translation/data/jlpt-meanings.json";
const LEVELS = new Set(["N5", "N4", "N3"]);
const BATCH_SIZE = 50;
const PARALLEL = 3;
const MAX_ROUNDS = 3;

const apiKey = process.env.ANTHROPIC_API_KEY;
if (!apiKey) {
  console.error("ANTHROPIC_API_KEY manquante (lancer avec --env-file=.env).");
  process.exit(1);
}
const client = new Anthropic({ apiKey });

const meanings = existsSync(OUTPUT) ? JSON.parse(readFileSync(OUTPUT, "utf8")) : {};
const words = [
  ...new Set(
    Object.entries(JLPT_WORDS)
      .filter(([, level]) => LEVELS.has(level))
      // « 嘘[うそ] », « キロ; キログラム » : découpés en mots réels.
      .flatMap(([word]) => jlptWordVariants(word)),
    // LIMIT=50 : essai sur un seul lot avant de tout générer.
  ),
].slice(0, Number(process.env.LIMIT ?? Infinity));

const schema = z.object({ m: z.record(z.string(), z.string().min(1).max(80)) });
let inputTokens = 0;
let outputTokens = 0;

function save() {
  mkdirSync("src/lib/translation/data", { recursive: true });
  // Ordre stable (diff lisible d'une génération à l'autre).
  const sorted = Object.fromEntries(Object.entries(meanings).sort(([a], [b]) => a.localeCompare(b, "ja")));
  writeFileSync(OUTPUT, `${JSON.stringify(sorted, null, 1)}\n`);
}

async function translateBatch(batch) {
  const prompt = `Tu es un dictionnaire japonais-français pour des débutants francophones.
Pour chaque mot japonais ci-dessous, donne son sens courant en français : très court (1 à 4 mots), au plus deux sens séparés par une virgule, en minuscules, sans article inutile, sans romaji ni explication. Pour un verbe, l'infinitif ; pour un adjectif, l'adjectif. Si le mot s'emploie surtout dans une tournure négative, donne le sens de la tournure (あまり : pas très, pas beaucoup).
Réponds uniquement en JSON : {"m":{"mot":"sens", ...}}, avec exactement les mots donnés comme clés.

Mots : ${batch.join("、")}`;
  const message = await client.messages.create(
    { model: "claude-haiku-4-5-20251001", max_tokens: 2500, messages: [{ role: "user", content: prompt }] },
    { timeout: 60_000 },
  );
  inputTokens += message.usage.input_tokens;
  outputTokens += message.usage.output_tokens;
  const text = message.content.map((block) => (block.type === "text" ? block.text : "")).join("");
  const json = text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1);
  const parsed = schema.safeParse(JSON.parse(json));
  if (!parsed.success) throw new Error("JSON inattendu");
  let added = 0;
  for (const word of batch) {
    const meaning = parsed.data.m[word]?.trim();
    if (meaning) {
      meanings[word] = meaning;
      added += 1;
    }
  }
  return added;
}

for (let round = 1; round <= MAX_ROUNDS; round += 1) {
  const todo = words.filter((word) => !meanings[word]);
  console.log(`Tour ${round} : ${todo.length} mots à traduire (sur ${words.length}).`);
  if (todo.length === 0) break;
  const batches = [];
  for (let start = 0; start < todo.length; start += BATCH_SIZE) batches.push(todo.slice(start, start + BATCH_SIZE));
  for (let start = 0; start < batches.length; start += PARALLEL) {
    const results = await Promise.allSettled(batches.slice(start, start + PARALLEL).map(translateBatch));
    for (const result of results)
      if (result.status === "rejected") console.warn("Lot raté (repris au tour suivant) :", result.reason?.message);
    save();
    console.log(
      `  lots ${Math.min(start + PARALLEL, batches.length)}/${batches.length} · ${Object.keys(meanings).length} sens`,
    );
  }
}

// Haiku 4.5 : 1 $ / million de tokens en entrée, 5 $ en sortie.
const cost = (inputTokens / 1e6) * 1 + (outputTokens / 1e6) * 5;
console.log(
  `Terminé : ${Object.keys(meanings).length} sens. Tokens : ${inputTokens} entrée, ${outputTokens} sortie (≈ ${cost.toFixed(2)} $).`,
);
