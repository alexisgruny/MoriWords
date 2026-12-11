import { expect, test } from "@playwright/test";

import { apiAs, storageStateOf } from "./helpers";

// Page /vocabulaire : mots rencontrés dans les textes, compte « kanji ».
test.use({ storageState: storageStateOf("kanji") });

const NETWORK_MESSAGE = "Connexion impossible. Vérifie ta connexion et réessaie.";

test.beforeAll(async () => {
  const api = await apiAs("kanji");
  const response = await api.post("/api/vocabulary", {
    data: {
      tokens: [{ surface: "猫", baseForm: "猫", reading: "ネコ", partOfSpeech: "名詞", difficulty: "N5", position: 0 }],
    },
  });
  expect(response.ok()).toBe(true);
  await api.dispose();
});

const word = (page: import("@playwright/test").Page) =>
  page.getByRole("button", { expanded: false }).filter({ hasText: "猫" });

test("chargement : le mot enregistré apparaît", async ({ page }) => {
  await page.goto("/vocabulaire");
  await expect(word(page)).toBeVisible();
});

test("toucher un mot affiche son sens (traduction simulée, sans Claude)", async ({ page }) => {
  await page.route("**/api/translate", (route) => route.fulfill({ json: { result: { translation: "chat" } } }));
  await page.goto("/vocabulaire");
  await word(page).click();
  await expect(page.getByText("chat", { exact: true })).toBeVisible();
});

test("sens refusé : message de la route", async ({ page }) => {
  await page.route("**/api/translate", (route) =>
    route.fulfill({ status: 403, json: { error: "Cette fonction utilise l'IA : réservée aux testeurs." } }),
  );
  await page.goto("/vocabulaire");
  await word(page).click();
  await expect(page.getByText("Cette fonction utilise l'IA : réservée aux testeurs.")).toBeVisible();
});

test("liste en erreur réseau : message visible, puis « Réessayer »", async ({ page }) => {
  let failing = true;
  await page.route("**/api/vocabulary", (route) => (failing ? route.abort("internetdisconnected") : route.continue()));
  await page.goto("/vocabulaire");
  await expect(page.getByRole("alert").getByText(NETWORK_MESSAGE)).toBeVisible();
  await expect(page.getByText("Aucun mot pour le moment.")).toHaveCount(0);
  failing = false;
  await page.getByRole("button", { name: "Réessayer" }).click();
  await expect(word(page)).toBeVisible();
});

test("liste en erreur serveur : message de la route", async ({ page }) => {
  await page.route("**/api/vocabulary", (route) =>
    route.fulfill({ status: 500, json: { error: "Impossible de récupérer le vocabulaire." } }),
  );
  await page.goto("/vocabulaire");
  await expect(page.getByRole("alert").getByText("Impossible de récupérer le vocabulaire.")).toBeVisible();
});
