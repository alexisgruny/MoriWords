import { type Page, expect, test } from "@playwright/test";

import { apiAs, storageStateOf } from "./helpers";

// Pages d'un deck (/decks/[deckId] : entraînement, en-tête, statistiques),
// compte « detail ».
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

// Fait échouer GET /api/decks/[deckId] (et seulement lui) tant que `state.failing`.
async function failDeckLoad(page: Page, deckId: string, state: { failing: boolean }, fulfill?: () => object) {
  await page.route(`**/api/decks/${deckId}`, (route) => {
    if (!state.failing || route.request().method() !== "GET") return route.continue();
    return fulfill ? route.fulfill(fulfill()) : route.abort("internetdisconnected");
  });
}

test.describe("entraînement", () => {
  test("chargement : nom du deck, cartes dues et carte active", async ({ page }) => {
    await page.goto(`/decks/${await deckIdByName("Entraînement")}`);
    await expect(page.getByRole("heading", { name: "Entraînement", level: 1 })).toBeVisible();
    await expect(page.getByText("2 carte(s)")).toBeVisible();
    await expect(page.getByRole("button", { name: /Afficher la réponse/ })).toBeVisible();
  });

  test("réviser une carte la retire des cartes dues", async ({ page }) => {
    await page.goto(`/decks/${await deckIdByName("Entraînement")}`);
    const due = page.locator("p", { hasText: "à revoir aujourd'hui" }).locator("strong");
    await expect(due).toHaveText("2");
    await page.getByRole("button", { name: /Afficher la réponse/ }).click();
    await page.getByRole("button", { name: /^Bien/ }).click();
    await expect(due).toHaveText("1");
    await expect(page.getByRole("button", { name: /Annuler la dernière réponse/ })).toBeVisible();
  });

  test("erreur réseau : message visible, puis « Réessayer » recharge le deck", async ({ page }) => {
    const deckId = await deckIdByName("Entraînement");
    const state = { failing: true };
    await failDeckLoad(page, deckId, state);
    await page.goto(`/decks/${deckId}`);
    await expect(page.getByRole("alert").getByText(NETWORK_MESSAGE)).toBeVisible();
    // Pas d'écran « session terminée » trompeur.
    await expect(page.getByText(/Ajoute de nouveaux mots/)).toHaveCount(0);

    state.failing = false;
    await page.getByRole("button", { name: "Réessayer" }).click();
    await expect(page.getByRole("button", { name: /Afficher la réponse/ })).toBeVisible();
    await expect(page.getByRole("button", { name: "Réessayer" })).toHaveCount(0);
  });

  test("erreur serveur : message de la route", async ({ page }) => {
    const deckId = await deckIdByName("Entraînement");
    await failDeckLoad(page, deckId, { failing: true }, () => ({
      status: 500,
      json: { error: "Impossible de récupérer le deck." },
    }));
    await page.goto(`/decks/${deckId}`);
    await expect(page.getByRole("alert").getByText("Impossible de récupérer le deck.")).toBeVisible();
  });

  test("deck inconnu : « Deck introuvable »", async ({ page }) => {
    await page.goto("/decks/deck-qui-n-existe-pas");
    await expect(page.getByText("Deck introuvable.")).toBeVisible();
    await expect(page.getByRole("link", { name: "Retour aux decks" })).toBeVisible();
  });

  test("révision sans réseau : message de connexion", async ({ page }) => {
    await page.goto(`/decks/${await deckIdByName("Entraînement")}`);
    await page.route("**/api/decks/*/cards/*/review", (route) => route.abort("internetdisconnected"));
    await page.getByRole("button", { name: /Afficher la réponse/ }).click();
    await page.getByRole("button", { name: /^Bien/ }).click();
    await expect(page.getByText(NETWORK_MESSAGE)).toBeVisible();
  });
});

test.describe("en-tête du deck", () => {
  test("renommer le deck", async ({ page }) => {
    await page.goto(`/decks/${await deckIdByName("À renommer")}`);
    await page.getByText("Gérer le deck").click();
    await page.getByRole("button", { name: "Renommer" }).click();
    await page.getByLabel("Nom du deck").fill("Renommé E2E");
    await page.getByRole("button", { name: "Enregistrer" }).click();
    await expect(page.getByText("Deck renommé.")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Renommé E2E", level: 1 })).toBeVisible();
  });

  test("renommer : message de la route en cas de refus", async ({ page }) => {
    const deckId = await deckIdByName("Entraînement");
    await page.goto(`/decks/${deckId}`);
    await page.route(`**/api/decks/${deckId}`, (route) =>
      route.request().method() === "PATCH"
        ? route.fulfill({ status: 400, json: { error: "Le nom du deck est requis." } })
        : route.continue(),
    );
    await page.getByText("Gérer le deck").click();
    await page.getByRole("button", { name: "Renommer" }).click();
    await page.getByLabel("Nom du deck").fill("Autre nom");
    await page.getByRole("button", { name: "Enregistrer" }).click();
    await expect(page.getByText("Le nom du deck est requis.")).toBeVisible();
  });

  test("exporter vers Anki télécharge un fichier", async ({ page }) => {
    await page.goto(`/decks/${await deckIdByName("À exporter")}`);
    await page.getByText("Gérer le deck").click();
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: "Exporter vers Anki" }).click();
    expect((await download).suggestedFilename()).toMatch(/\.txt$/);
  });

  test("export en erreur serveur : message de la route", async ({ page }) => {
    const deckId = await deckIdByName("À exporter");
    await page.goto(`/decks/${deckId}`);
    await page.route("**/api/decks/*/export/anki", (route) =>
      route.fulfill({ status: 500, json: { error: "Impossible d'exporter ce deck." } }),
    );
    await page.getByText("Gérer le deck").click();
    await page.getByRole("button", { name: "Exporter vers Anki" }).click();
    await expect(page.getByText("Impossible d'exporter ce deck.")).toBeVisible();
  });

  test("supprimer le deck renvoie à la liste", async ({ page }) => {
    await page.goto(`/decks/${await deckIdByName("À supprimer")}`);
    await page.getByText("Gérer le deck").click();
    await page.getByRole("button", { name: "Supprimer le deck" }).click();
    await page.getByRole("alertdialog").getByRole("button", { name: "Supprimer" }).click();
    await expect(page).toHaveURL(/\/decks$/);
    await expect(page.getByText("Deck supprimé.")).toBeVisible();
  });
});

test.describe("statistiques", () => {
  test("chargement : vue d'ensemble et dernières révisions", async ({ page }) => {
    await page.goto(`/decks/${await deckIdByName("Entraînement")}/stats`);
    await expect(page.getByRole("heading", { name: "Vue d'ensemble" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Réessayer" })).toHaveCount(0);
  });

  test("erreur réseau puis « Réessayer »", async ({ page }) => {
    const deckId = await deckIdByName("Entraînement");
    let failing = true;
    await page.route("**/api/decks/*/stats", (route) =>
      failing ? route.abort("internetdisconnected") : route.continue(),
    );
    await page.goto(`/decks/${deckId}/stats`);
    await expect(page.getByRole("alert").getByText(NETWORK_MESSAGE)).toBeVisible();
    failing = false;
    await page.getByRole("button", { name: "Réessayer" }).click();
    await expect(page.getByRole("button", { name: "Réessayer" })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Vue d'ensemble" })).toBeVisible();
  });

  test("erreur serveur des cartes : message de la route", async ({ page }) => {
    const deckId = await deckIdByName("Entraînement");
    await page.route(`**/api/decks/${deckId}/cards`, (route) =>
      route.fulfill({ status: 500, json: { error: "Impossible de récupérer les cartes du deck." } }),
    );
    await page.goto(`/decks/${deckId}/stats`);
    await expect(page.getByRole("alert").getByText("Impossible de récupérer les cartes du deck.")).toBeVisible();
  });
});
