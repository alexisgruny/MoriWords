import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

import { localTestDatabaseUrl } from "./scripts/test-database.mjs";

export default defineConfig(() => ({
  test: {
    // Seule DATABASE_URL est transmise aux tests, et elle pointe sur une base
    // locale dédiée (<base de .env>_test, ou TEST_DATABASE_URL), jamais sur
    // la base de dev : refusée si elle n'est pas locale ou ne finit pas par
    // _test. Les autres secrets (ANTHROPIC_API_KEY, ELEVENLABS_API_KEY, ...)
    // restent absents : les tests passent par leurs replis « clé manquante »
    // au lieu de faire de vrais appels payants.
    env: { DATABASE_URL: localTestDatabaseUrl("test", process.env.TEST_DATABASE_URL) },
    // Crée la base de test si besoin et applique les migrations.
    globalSetup: ["./vitest.global-setup.mts"],
    setupFiles: ["./vitest.setup.mts"],
    // Tests d'intégration (vraie base) et chargement du dictionnaire kuromoji :
    // les 5 s par défaut sautaient quand la machine est chargée.
    testTimeout: 30_000,
    hookTimeout: 30_000,
    // Deux processus au plus : chaque fichier de test charge les données des
    // cours et du dictionnaire. Avec un processus par cœur, le PC de dev (8 Go)
    // saturait sa RAM et écrivait dans le fichier d'échange, sur un disque lent.
    maxWorkers: 2,
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
}));
