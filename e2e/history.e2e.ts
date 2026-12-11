import { expect, test } from "@playwright/test";

import { apiAs, storageStateOf } from "./helpers";

// Page /historique : textes analysés, compte « kanji » (aucun autre test
// n'y enregistre de texte).
test.use({ storageState: storageStateOf("kanji") });

const NETWORK_MESSAGE = "Connexion impossible. Vérifie ta connexion et réessaie.";

test.beforeAll(async () => {
  const api = await apiAs("kanji");
  const response = await api.post("/api/source-texts", {
    data: { title: "Texte E2E historique", content: "猫が好きです。" },
  });
  expect(response.ok()).toBe(true);
  await api.dispose();
});

test("chargement : le texte enregistré apparaît", async ({ page }) => {
  await page.goto("/historique");
  await expect(page.getByText("Texte E2E historique").first()).toBeVisible();
});

test("recherche : un texte qui ne correspond pas est masqué", async ({ page }) => {
  await page.goto("/historique");
  await expect(page.getByText("Texte E2E historique").first()).toBeVisible();
  await page.getByRole("searchbox").or(page.getByRole("textbox")).first().fill("introuvable-e2e");
  await expect(page.getByText("Aucun texte ne correspond à la recherche.")).toBeVisible();
});

test("erreur réseau : message visible, puis « Réessayer »", async ({ page }) => {
  let failing = true;
  await page.route("**/api/source-texts?**", (route) =>
    failing ? route.abort("internetdisconnected") : route.continue(),
  );
  await page.goto("/historique");
  await expect(page.getByRole("alert").getByText(NETWORK_MESSAGE)).toBeVisible();
  await expect(page.getByText("Aucun texte analysé pour le moment.")).toHaveCount(0);
  failing = false;
  await page.getByRole("button", { name: "Réessayer" }).click();
  await expect(page.getByText("Texte E2E historique").first()).toBeVisible();
});

test("erreur serveur : message de la route", async ({ page }) => {
  await page.route("**/api/source-texts?**", (route) =>
    route.fulfill({ status: 500, json: { error: "Impossible de récupérer les textes." } }),
  );
  await page.goto("/historique");
  await expect(page.getByRole("alert").getByText("Impossible de récupérer les textes.")).toBeVisible();
});
