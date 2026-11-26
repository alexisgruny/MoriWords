import { expect, test } from "@playwright/test";

import { storageStateOf } from "./helpers";

// /admin : réservé au compte OWNER_EMAIL (owner@e2e.test sur le serveur de test).

test.describe("propriétaire", () => {
  test.use({ storageState: storageStateOf("owner") });

  test("accède à l'administration", async ({ page }) => {
    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: "Admin", level: 1 })).toBeVisible();
  });
});

test.describe("autre compte", () => {
  test.use({ storageState: storageStateOf("decks") });

  test("reçoit une page introuvable", async ({ page }) => {
    const response = await page.goto("/admin");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page introuvable" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Admin", level: 1 })).toHaveCount(0);
  });
});

test("sans session : renvoi vers la connexion", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/connexion\?suivant=%2Fadmin$/);
});
