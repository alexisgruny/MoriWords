import { expect, test } from "@playwright/test";

import { storageStateOf } from "./helpers";

// Écran /decks (liste, création, suppression, erreurs), compte « decks ».
test.use({ storageState: storageStateOf("decks") });

const deckList = (page: import("@playwright/test").Page) => page.locator("main");

test("la liste affiche les decks du compte", async ({ page }) => {
  await page.goto("/decks");
  await expect(page.getByRole("heading", { name: "Tous les decks" })).toBeVisible();
  await expect(deckList(page).getByText("Vocabulaire N5").first()).toBeVisible();
  await expect(deckList(page).getByText("Verbes").first()).toBeVisible();
});

test("créer un deck l'ajoute à la liste avec un message", async ({ page }) => {
  const name = `Deck créé ${Date.now()}`;
  await page.goto("/decks");
  await page.getByLabel("Nom du deck").fill(name);
  await page.getByRole("button", { name: "Créer le deck" }).click();
  await expect(page.getByText(`Deck « ${name} » créé.`)).toBeVisible();
  await expect(page.getByRole("button", { name: new RegExp(`Supprimer le deck «\\s${name}`) })).toBeVisible();
});

test("un nom vide est refusé sans appel au serveur", async ({ page }) => {
  await page.goto("/decks");
  let posted = false;
  page.on("request", (request) => {
    if (request.method() === "POST" && request.url().endsWith("/api/decks")) posted = true;
  });
  await page.getByLabel("Nom du deck").fill("   ");
  await page.getByRole("button", { name: "Créer le deck" }).click();
  await expect(page.getByText("Le nom du deck est requis.")).toBeVisible();
  expect(posted).toBe(false);
});

test("supprimer un deck après confirmation", async ({ page }) => {
  const name = `À supprimer ${Date.now()}`;
  await page.goto("/decks");
  await page.getByLabel("Nom du deck").fill(name);
  await page.getByRole("button", { name: "Créer le deck" }).click();
  const deleteButton = page.getByRole("button", { name: new RegExp(`Supprimer le deck «\\s${name}`) });
  await deleteButton.click();
  await page.getByRole("alertdialog").getByRole("button", { name: "Supprimer" }).click();
  await expect(page.getByText("Deck supprimé.")).toBeVisible();
  await expect(deleteButton).toHaveCount(0);

  await page.reload();
  await expect(page.getByRole("heading", { name: "Tous les decks" })).toBeVisible();
  await expect(page.getByText(name)).toHaveCount(0);
});

test("création sans réseau : message de connexion", async ({ page }) => {
  await page.goto("/decks");
  await expect(deckList(page).getByText("Vocabulaire N5").first()).toBeVisible();
  await page.route("**/api/decks", (route) =>
    route.request().method() === "POST" ? route.abort("internetdisconnected") : route.continue(),
  );
  await page.getByLabel("Nom du deck").fill("Hors ligne");
  await page.getByRole("button", { name: "Créer le deck" }).click();
  await expect(page.getByText("Connexion impossible. Vérifie ta connexion et réessaie.")).toBeVisible();
});

test("liste en erreur : message visible, puis « Réessayer » la recharge", async ({ page }) => {
  let failing = true;
  await page.route("**/api/decks", (route) =>
    failing && route.request().method() === "GET" ? route.abort("internetdisconnected") : route.continue(),
  );
  await page.goto("/decks");
  await expect(
    page.getByRole("alert").getByText("Connexion impossible. Vérifie ta connexion et réessaie."),
  ).toBeVisible();
  // L'état vide ne doit pas laisser croire qu'il n'y a aucun deck.
  await expect(page.getByText("Pas encore de deck.")).toHaveCount(0);

  failing = false;
  await page.getByRole("button", { name: "Réessayer" }).click();
  await expect(deckList(page).getByText("Vocabulaire N5").first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Réessayer" })).toHaveCount(0);
});

test("liste en erreur serveur : message de la route", async ({ page }) => {
  await page.route("**/api/decks", (route) =>
    route.request().method() === "GET"
      ? route.fulfill({ status: 500, json: { error: "Impossible de récupérer les decks." } })
      : route.continue(),
  );
  await page.goto("/decks");
  await expect(page.getByRole("alert").getByText("Impossible de récupérer les decks.")).toBeVisible();
});
