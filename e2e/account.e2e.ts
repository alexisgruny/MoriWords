import { expect, test } from "@playwright/test";

import { E2E_BASE_URL } from "./env.mjs";
import { signUpWith, storageStateOf } from "./helpers";

// Page /compte : préférences, niveau, suppression du compte.
const NETWORK_MESSAGE = "Connexion impossible. Vérifie ta connexion et réessaie.";

test.describe("compte « account »", () => {
  test.use({ storageState: storageStateOf("account") });

  test("chargement : préférences et niveau", async ({ page }) => {
    await page.goto("/compte");
    await expect(page.getByRole("heading", { name: "Mon compte", level: 1 })).toBeVisible();
    await expect(page.getByRole("radio", { name: "10" })).toHaveAttribute("aria-checked", "true");
    await expect(page.getByRole("radio", { name: "10" })).toBeEnabled();
    await expect(page.getByLabel(/J'ai déjà les bases/)).toBeEnabled();
  });

  test("changer le nombre de nouveaux mots par jour", async ({ page }) => {
    await page.goto("/compte");
    await page.getByRole("radio", { name: "15" }).click();
    await expect(page.getByText(/C'est noté\s: 15 nouveaux mots par jour\./)).toBeVisible();
    await page.reload();
    await expect(page.getByRole("radio", { name: "15" })).toHaveAttribute("aria-checked", "true");
  });

  test("préférences en erreur réseau : message visible, puis « Réessayer »", async ({ page }) => {
    let failing = true;
    await page.route("**/api/account/preferences", (route) =>
      failing && route.request().method() === "GET" ? route.abort("internetdisconnected") : route.continue(),
    );
    await page.goto("/compte");
    await expect(page.getByRole("alert").getByText(NETWORK_MESSAGE)).toBeVisible();
    failing = false;
    await page.getByRole("button", { name: "Réessayer" }).click();
    await expect(
      page
        .getByRole("radio", { name: "10" })
        .or(page.getByRole("radio", { name: "15" }))
        .first(),
    ).toBeEnabled();
    await expect(page.getByRole("button", { name: "Réessayer" })).toHaveCount(0);
  });

  test("niveau en erreur serveur : message de la route", async ({ page }) => {
    await page.route("**/api/course", (route) =>
      route.request().method() === "GET"
        ? route.fulfill({ status: 500, json: { error: "Impossible de charger ta progression." } })
        : route.continue(),
    );
    await page.goto("/compte");
    await expect(page.getByRole("alert").getByText("Impossible de charger ta progression.")).toBeVisible();
  });

  test("enregistrement refusé : message de la route, choix remis comme avant", async ({ page }) => {
    await page.goto("/compte");
    const checked = page.getByRole("radio", { checked: true });
    await expect(checked).toBeEnabled();
    const before = await checked.textContent();
    await page.route("**/api/account/preferences", (route) =>
      route.request().method() === "PATCH"
        ? route.fulfill({ status: 400, json: { error: "Préférence invalide." } })
        : route.continue(),
    );
    await page.getByRole("radio", { name: "20" }).click();
    await expect(page.getByRole("alert").getByText("Préférence invalide.")).toBeVisible();
    await expect(page.getByRole("radio", { checked: true })).toHaveText(before!);
  });
});

test("supprimer son compte (compte jetable)", async ({ browser }) => {
  const api = await signUpWith({ name: "Jetable E2E", email: `jetable-${Date.now()}@e2e.test` });
  const context = await browser.newContext({ baseURL: E2E_BASE_URL, storageState: await api.storageState() });
  await api.dispose();
  const page = await context.newPage();

  await page.goto("/compte");
  const submit = page.getByRole("button", { name: "Supprimer définitivement" });
  await expect(submit).toBeDisabled();
  await page.getByLabel(/Tape SUPPRIMER pour confirmer/).fill("SUPPRIMER");
  await submit.click();
  await expect(page).toHaveURL(/\/inscription$/);

  // Session partie avec le compte : retour vers la connexion.
  await page.goto("/decks");
  await expect(page).toHaveURL(/\/connexion/);
  await context.close();
});
