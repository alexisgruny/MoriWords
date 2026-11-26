// Serveur des tests end-to-end (lancé par Playwright, voir playwright.config.ts) :
// remet à zéro la base de test, applique les migrations, construit l'app puis
// la sert en mode production sur le port 3100. Le mode production ne relit
// jamais .env en cours de route (le mode dev le recharge s'il change).
// E2E_SKIP_BUILD=1 réutilise le dernier build (plus rapide, à vos risques).
import { spawn, spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { ensureTestDatabase } from "../scripts/test-database.mjs";

import { E2E_PORT, assertSafeDatabaseUrl, e2eServerEnv } from "./env.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const env = e2eServerEnv();
assertSafeDatabaseUrl(env.DATABASE_URL);

// Commandes fixes en une chaîne (shell nécessaire pour npx sous Windows).
function run(command) {
  const result = spawnSync(command, { cwd: root, env, stdio: "inherit", shell: true });
  if (result.status !== 0) {
    throw new Error(`[e2e] échec : ${command}`);
  }
}

await ensureTestDatabase(env.DATABASE_URL, "e2e", { drop: true });
console.log("[e2e] base de test recréée");
run("npx prisma migrate deploy --config prisma7.config.ts");
if (process.env.E2E_SKIP_BUILD !== "1") {
  run("npx next build");
}

const server = spawn(`npx next start -p ${E2E_PORT}`, { cwd: root, env, stdio: "inherit", shell: true });
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => server.kill(signal));
}
server.on("exit", (code) => process.exit(code ?? 0));
