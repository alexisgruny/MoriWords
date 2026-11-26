import { expect, test } from "@playwright/test";

import { apiAs, storageStateOf } from "./helpers";

// Révision en mode « Écrire les kanji » : seuls les kanji qui ont un tracé
// (public/strokes) deviennent des cases à dessiner.
test.use({ storageState: storageStateOf("review") });

async function deckIdByName(name: string): Promise<string> {
  const api = await apiAs("review");
  const { decks } = (await (await api.get("/api/decks")).json()) as { decks: { id: string; name: string }[] };
  await api.dispose();
  const deck = decks.find((candidate) => candidate.name === name);
  if (!deck) throw new Error(`Deck « ${name} » absent du seed.`);
  return deck.id;
}

test("人々 : une case pour 人, 々 reste écrit", async ({ page }) => {
  await page.goto(`/decks/${await deckIdByName("Écriture 人々")}`);
  await page.getByRole("button", { name: "Écrire les kanji" }).click();

  const word = page.getByLabel("Mot à écrire");
  await expect(word).toBeVisible();
  // Le texte affiché : 々 seulement (人 est une case vide).
  await expect(word).toHaveText("々");
  await expect(page.getByRole("img", { name: /Case d'écriture/ })).toBeVisible();
  // Un seul kanji à dessiner : pas de compteur « Kanji 1 sur 2 ».
  await expect(page.getByText(/Kanji 1 sur/)).toHaveCount(0);
});

test("薔薇 (hors JLPT, sans tracé) : révision normale, aucune case", async ({ page }) => {
  await page.goto(`/decks/${await deckIdByName("Écriture hors JLPT")}`);
  await page.getByRole("button", { name: "Écrire les kanji" }).click();

  await expect(page.getByRole("button", { name: /Afficher la réponse/ })).toBeVisible();
  await expect(page.getByLabel("Mot à écrire")).toHaveCount(0);
  await expect(page.getByRole("img", { name: /Case d'écriture/ })).toHaveCount(0);
  await expect(page.getByText("Le tracé de ce caractère n'a pas pu être chargé.")).toHaveCount(0);
});

test("« Réviser tout » en mode écriture : 人々 d'abord, avec sa case", async ({ page }) => {
  await page.goto("/decks/reviser");
  await page.getByRole("button", { name: /Écrire les kanji/ }).click();
  // Ordre des plus en retard : 人々 (seed) avant 薔薇.
  await expect(page.getByLabel("Mot à écrire")).toHaveText("々");
  await expect(page.getByRole("img", { name: /Case d'écriture/ })).toBeVisible();
  await expect(page.getByText("Le tracé de ce caractère n'a pas pu être chargé.")).toHaveCount(0);
});
