import { expect, test } from "@playwright/test";

import { apiAs, storageStateOf } from "./helpers";

// Page « Mots » d'un deck (/decks/[deckId]/mots), compte « detail ».
test.use({ storageState: storageStateOf("detail") });

const NETWORK_MESSAGE = "Connexion impossible. Vérifie ta connexion et réessaie.";

async function deckIdByName(name: string): Promise<string> {
  const api = await apiAs("detail");
  const { decks } = (await (await api.get("/api/decks")).json()) as { decks: { id: string; name: string }[] };
  await api.dispose();
  const deck = decks.find((candidate) => candidate.name === name);
  if (!deck) throw new Error(`Deck « ${name} » absent du seed.`);
  return deck.id;
}

test("chargement : les mots du deck", async ({ page }) => {
  await page.goto(`/decks/${await deckIdByName("Mots liste")}/mots`);
  await expect(page.getByText("montagne")).toBeVisible();
  await expect(page.getByText("rivière")).toBeVisible();
});

test("éditer le sens d'un mot", async ({ page }) => {
  await page.goto(`/decks/${await deckIdByName("Mots à éditer")}/mots`);
  await page.getByRole("button", { name: "Éditer" }).click();
  await page.getByLabel(/^Sens de «\s木/).fill("bois");
  await page.getByRole("button", { name: "Enregistrer" }).click();
  await expect(page.getByText("Mot mis à jour.")).toBeVisible();
  await expect(page.getByText("bois", { exact: true })).toBeVisible();
});

test("supprimer un mot après confirmation", async ({ page }) => {
  await page.goto(`/decks/${await deckIdByName("Mots à supprimer")}/mots`);
  await page.getByRole("button", { name: "Supprimer", exact: true }).click();
  await page.getByRole("alertdialog").getByRole("button", { name: "Supprimer" }).click();
  await expect(page.getByText("Carte supprimée.")).toBeVisible();
  await expect(page.getByText("Aucun mot dans ce deck pour le moment.")).toBeVisible();
});

test("erreur réseau : message visible, puis « Réessayer » recharge les mots", async ({ page }) => {
  const deckId = await deckIdByName("Mots liste");
  let failing = true;
  await page.route(`**/api/decks/${deckId}/cards`, (route) =>
    failing ? route.abort("internetdisconnected") : route.continue(),
  );
  await page.goto(`/decks/${deckId}/mots`);
  await expect(page.getByRole("alert").getByText(NETWORK_MESSAGE)).toBeVisible();
  // Pas d'état « aucun mot » trompeur.
  await expect(page.getByText("Aucun mot dans ce deck pour le moment.")).toHaveCount(0);

  failing = false;
  await page.getByRole("button", { name: "Réessayer" }).click();
  await expect(page.getByText("montagne")).toBeVisible();
  await expect(page.getByRole("button", { name: "Réessayer" })).toHaveCount(0);
});

test("erreur serveur : message de la route", async ({ page }) => {
  const deckId = await deckIdByName("Mots liste");
  await page.route(`**/api/decks/${deckId}/cards`, (route) =>
    route.fulfill({ status: 500, json: { error: "Impossible de récupérer les cartes du deck." } }),
  );
  await page.goto(`/decks/${deckId}/mots`);
  await expect(page.getByRole("alert").getByText("Impossible de récupérer les cartes du deck.")).toBeVisible();
});

test("exemples refusés : message de la route (sans appel à Claude)", async ({ page }) => {
  await page.goto(`/decks/${await deckIdByName("Mots liste")}/mots`);
  await page.route("**/api/decks/*/cards/*/examples", (route) =>
    route.fulfill({ status: 502, json: { error: "Le service d'exemples est indisponible." } }),
  );
  await page.getByRole("button", { name: "Exemples et contextes" }).first().click();
  await page.getByRole("button", { name: "Générer 5 exemples" }).click();
  await expect(page.getByText("Le service d'exemples est indisponible.")).toBeVisible();
});

test("édition sans réseau : message de connexion", async ({ page }) => {
  await page.goto(`/decks/${await deckIdByName("Mots liste")}/mots`);
  await page.route("**/api/decks/*/cards/*", (route) =>
    route.request().method() === "PATCH" ? route.abort("internetdisconnected") : route.continue(),
  );
  await page.getByRole("button", { name: "Éditer" }).first().click();
  await page.getByLabel(/^Sens de «/).fill("autre sens");
  await page.getByRole("button", { name: "Enregistrer" }).click();
  await expect(page.getByText(NETWORK_MESSAGE)).toBeVisible();
});
