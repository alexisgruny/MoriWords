import { expect, test } from "@playwright/test";

import { storageStateOf } from "./helpers";

// Page /kanji (publique) : ajout au deck pour un compte connecté.
const NETWORK_MESSAGE = "Connexion impossible. Vérifie ta connexion et réessaie.";

test("visiteur sans compte : liste affichée, aucune erreur pour le 401 des decks", async ({ page }) => {
  await page.goto("/kanji");
  await expect(page.getByRole("heading", { name: "Kanji par niveau JLPT" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Réessayer" })).toHaveCount(0);
  await expect(page.getByText("Connecte-toi pour continuer.")).toHaveCount(0);
});

test.describe("connecté", () => {
  test.use({ storageState: storageStateOf("kanji") });

  test("chargement : le deck de destination est proposé", async ({ page }) => {
    await page.goto("/kanji");
    await expect(page.getByLabel("Deck de destination")).toHaveValue(/.+/);
    await expect(page.getByLabel("Deck de destination").locator("option", { hasText: "Kanji E2E" })).toHaveCount(1);
  });

  test("ajouter un kanji au deck", async ({ page }) => {
    await page.goto("/kanji");
    await expect(page.getByLabel("Deck de destination")).toBeVisible();
    // Ordinateur : bouton « + Ajouter » sous chaque kanji (N5 par défaut, 一 en premier).
    await page.getByRole("button", { name: "+ Ajouter" }).first().click();
    await expect(page.getByText(/« 一\s» ajouté au deck\./)).toBeVisible();
  });

  test("decks en erreur réseau : message visible, puis « Réessayer »", async ({ page }) => {
    let failing = true;
    await page.route("**/api/decks?editable=1", (route) =>
      failing ? route.abort("internetdisconnected") : route.continue(),
    );
    await page.goto("/kanji");
    await expect(page.getByRole("alert").getByText(NETWORK_MESSAGE)).toBeVisible();
    // Plus de « Tes ajouts iront dans un nouveau deck » trompeur.
    await expect(page.getByText(/Tes ajouts iront dans un nouveau deck/)).toHaveCount(0);

    failing = false;
    await page.getByRole("button", { name: "Réessayer" }).click();
    await expect(page.getByLabel("Deck de destination")).toBeVisible();
  });

  test("ajout refusé par le serveur : message de la route", async ({ page }) => {
    await page.goto("/kanji");
    await expect(page.getByLabel("Deck de destination")).toBeVisible();
    await page.route("**/api/decks/*/cards/bulk", (route) =>
      route.fulfill({ status: 413, json: { error: "Trop de cartes d'un coup." } }),
    );
    await page.getByRole("button", { name: "+ Ajouter" }).first().click();
    await expect(page.getByText("Trop de cartes d'un coup.")).toBeVisible();
  });

  test("ajout sans réseau : message de connexion", async ({ page }) => {
    await page.goto("/kanji");
    await expect(page.getByLabel("Deck de destination")).toBeVisible();
    await page.route("**/api/decks/*/cards/bulk", (route) => route.abort("internetdisconnected"));
    await page.getByRole("button", { name: "+ Ajouter" }).first().click();
    await expect(page.getByText(NETWORK_MESSAGE)).toBeVisible();
  });
});
