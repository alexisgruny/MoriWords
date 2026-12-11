import { defineConfig, devices } from "@playwright/test";

import { E2E_BASE_URL } from "./e2e/env.mjs";

// Tests end-to-end (npm run test:e2e), hors de npm run check pour l'instant.
// Le serveur de test (e2e/server.mjs) recrée une base locale dédiée
// (<base>_e2e) à chaque lancement : jamais la base de dev ni la prod.
export default defineConfig({
  testDir: "./e2e",
  // .e2e.ts : pas confondus avec les tests Vitest (*.test.ts).
  testMatch: /.*\.(e2e|setup)\.ts$/,
  // Une seule base partagée et une limite de 20 connexions / 15 min par IP :
  // pas de parallélisme, pour des tests stables.
  workers: 1,
  fullyParallel: false,
  retries: 0,
  timeout: 30_000,
  expect: { timeout: 10_000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: E2E_BASE_URL,
    locale: "fr-FR",
    timezoneId: "Europe/Paris",
    trace: "retain-on-failure",
    // Le service worker de l'app (public/sw.js) ferait passer les requêtes
    // hors de page.route : les tests d'erreur réseau ne les intercepteraient plus.
    serviceWorkers: "block",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "setup", testMatch: /.*\.setup\.ts$/ },
    {
      name: "chromium",
      testMatch: /.*\.e2e\.ts$/,
      use: { ...devices["Desktop Chrome"] },
      dependencies: ["setup"],
    },
  ],
  webServer: {
    command: "node e2e/server.mjs",
    url: E2E_BASE_URL,
    // Build de production compris.
    timeout: 600_000,
    reuseExistingServer: false,
    stdout: "pipe",
    stderr: "pipe",
  },
});
