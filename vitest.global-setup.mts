import { spawnSync } from "node:child_process";

import { ensureTestDatabase, localTestDatabaseUrl } from "./scripts/test-database.mjs";

// Avant les tests Vitest : la base locale dédiée (<base>_test) existe et est
// à jour des migrations. Les tests d'intégration n'écrivent que dans elle.
export default async function setup() {
  const url = localTestDatabaseUrl("test", process.env.TEST_DATABASE_URL);
  await ensureTestDatabase(url, "test");
  // Commande fixe en une chaîne (shell nécessaire pour npx sous Windows).
  const result = spawnSync("npx prisma migrate deploy --config prisma7.config.ts", {
    // prisma7.config.ts lit DATABASE_URL_UNPOOLED en priorité : les deux pointent ici.
    env: { ...process.env, DATABASE_URL: url, DATABASE_URL_UNPOOLED: url },
    stdio: "pipe",
    encoding: "utf8",
    shell: true,
  });
  if (result.status !== 0) {
    throw new Error(`Migrations de la base de test en échec :\n${result.stdout}\n${result.stderr}`);
  }
}
