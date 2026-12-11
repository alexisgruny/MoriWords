import { expect, test } from "@playwright/test";

import { E2E_PASSWORD, E2E_USERS } from "./env.mjs";

// Connexion, session et inscription, sans session enregistrée.
const { auth } = E2E_USERS;

async function signIn(page: import("@playwright/test").Page, password: string) {
  await page.getByLabel("Email", { exact: true }).fill(auth.email);
  await page.getByLabel("Mot de passe", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Se connecter" }).click();
}

test("une page privée renvoie vers la connexion avec la page demandée", async ({ page }) => {
  await page.goto("/decks");
  await expect(page).toHaveURL(/\/connexion\?suivant=%2Fdecks$/);
});

test("un mauvais mot de passe affiche une erreur et ne connecte pas", async ({ page }) => {
  await page.goto("/connexion?suivant=/decks");
  await signIn(page, "pas-le-bon-mot-de-passe");
  await expect(page.getByText("Email ou mot de passe incorrect.")).toBeVisible();
  await expect(page).toHaveURL(/\/connexion/);
});

test("connexion, session gardée après rechargement, puis déconnexion", async ({ page }) => {
  await page.goto("/decks");
  await signIn(page, E2E_PASSWORD);
  await expect(page).toHaveURL(/\/decks$/);
  await expect(page.getByRole("heading", { name: "Decks", level: 1 })).toBeVisible();

  await page.reload();
  await expect(page).toHaveURL(/\/decks$/);
  await expect(page.getByRole("heading", { name: "Decks", level: 1 })).toBeVisible();

  await page.getByRole("button", { name: `Compte de ${auth.name}` }).click();
  await page.getByRole("menuitem", { name: "Se déconnecter" }).click();
  await expect(page).toHaveURL(/\/connexion/);

  await page.goto("/decks");
  await expect(page).toHaveURL(/\/connexion\?suivant=%2Fdecks$/);
});

test("inscription par e-mail (sans envoi d'e-mail en local)", async ({ page }) => {
  await page.goto("/inscription");
  await page.getByLabel("Prénom ou pseudo").fill("Nouveau E2E");
  await page.getByLabel("Email", { exact: true }).fill(`nouveau-${Date.now()}@e2e.test`);
  // Libellé de l'inscription : « Mot de passe (8 caractères minimum) ».
  await page.getByLabel(/^Mot de passe/).fill(E2E_PASSWORD);
  // better-auth limite les inscriptions (3 par 10 s en production), et le seed
  // vient d'en faire plusieurs : attendre la fin de la fenêtre, puis réessayer.
  test.setTimeout(60_000);
  const submit = page.getByRole("button", { name: "Créer mon compte" });
  const limited = page.getByText("Trop de tentatives. Réessaie dans quelques minutes.");
  await submit.click();
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const outcome = await Promise.race([
      page.waitForURL(/\/parcours\/hiragana-base$/).then(() => "ok"),
      limited.waitFor().then(() => "limited"),
    ]);
    if (outcome === "ok") break;
    await page.waitForTimeout(11_000);
    await submit.click();
  }
  // Débutant sans page demandée : directement la première leçon.
  await expect(page).toHaveURL(/\/parcours\/hiragana-base$/);
});

test("sans envoi d'e-mails configuré, « mot de passe oublié » est masqué", async ({ page }) => {
  await page.goto("/connexion");
  await expect(page.getByRole("button", { name: "Se connecter" })).toBeVisible();
  await expect(page.getByText(/Mot de passe oublié/)).toHaveCount(0);
});
