// Serveur des tests end-to-end (lancé par Playwright, voir playwright.config.ts) :
// remet à zéro la base de test, applique les migrations, construit l'app puis
// la sert en mode production sur le port 3100. Le mode production ne relit
// jamais .env en cours de route (le mode dev le recharge s'il change).
// E2E_SKIP_BUILD=1 réutilise le dernier build (plus rapide, à vos risques).
import { spawn, spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

import pg from "pg";

import { E2E_PORT, assertSafeDatabaseUrl, e2eServerEnv } from "./env.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const env = e2eServerEnv();
assertSafeDatabaseUrl(env.DATABASE_URL);

async function resetDatabase(databaseUrl) {
  const url = new URL(databaseUrl);
  const name = url.pathname.slice(1);
  url.pathname = "/postgres";
  const client = new pg.Client({ connectionString: url.toString() });
  await client.connect();
  try {
    // Nom vérifié (local, suffixe _e2e) : pas d'injection possible.
    await client.query(`DROP DATABASE IF EXISTS "${name}" WITH (FORCE)`);
    await client.query(`CREATE DATABASE "${name}"`);
  } finally {
    await client.end();
  }
  console.log(`[e2e] base ${name} recréée`);
}

function run(command, args) {
  const result = spawnSync(command, args, { cwd: root, env, stdio: "inherit", shell: process.platform === "win32" });
  if (result.status !== 0) {
    throw new Error(`[e2e] échec : ${command} ${args.join(" ")}`);
  }
}

await resetDatabase(env.DATABASE_URL);
run("npx", ["prisma", "migrate", "deploy", "--config", "prisma7.config.ts"]);
if (process.env.E2E_SKIP_BUILD !== "1") {
  run("npx", ["next", "build"]);
}

const server = spawn("npx", ["next", "start", "-p", String(E2E_PORT)], {
  cwd: root,
  env,
  stdio: "inherit",
  shell: process.platform === "win32",
});
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.kill(signal));
}
server.on("exit", (code) => process.exit(code ?? 0));
