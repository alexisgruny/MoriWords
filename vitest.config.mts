import { fileURLToPath } from "node:url";

import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

export default defineConfig(({ mode }) => ({
  test: {
    // Only DATABASE_URL is exposed to tests (needed by the real-DB integration
    // test). Other secrets (ANTHROPIC_API_KEY, ELEVENLABS_API_KEY, ...) stay
    // unset so unit tests keep exercising their "missing key" fallback paths
    // instead of accidentally making real, billable API calls.
    env: { DATABASE_URL: loadEnv(mode, process.cwd(), "").DATABASE_URL },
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
