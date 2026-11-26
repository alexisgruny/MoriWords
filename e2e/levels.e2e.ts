import { expect, test } from "@playwright/test";

import { storageStateOf } from "./helpers";

// Page /paliers : examens blancs par niveau, compte « exams ».
test.use({ storageState: storageStateOf("exams") });

const NETWORK_MESSAGE = "Connexion impossible. Vérifie ta connexion et réessaie.";

test("chargement : les paliers N5 à N1", async ({ page }) => {
  await page.goto("/paliers");
  await expect(page.getByRole("heading", { name: "Paliers MoriWords", level: 1 })).toBeVisible();
  await expect(page.getByRole("button", { name: "Passer l'examen" }).first()).toBeVisible();
});

test("passer l'examen N5 : première question affichée", async ({ page }) => {
  await page.goto("/paliers");
  await page.getByRole("button", { name: "Passer l'examen" }).first().click();
  await expect(page.getByText(/Question 1 \/ \d+/)).toBeVisible();
});

test("paliers en erreur réseau : message visible, puis « Réessayer »", async ({ page }) => {
  let failing = true;
  await page.route("**/api/exams", (route) =>
    failing && route.request().method() === "GET" ? route.abort("internetdisconnected") : route.continue(),
  );
  await page.goto("/paliers");
  await expect(page.getByRole("alert").getByText(NETWORK_MESSAGE)).toBeVisible();
  // Plus de « Chargement… » sans fin.
  await expect(page.getByText("Chargement…")).toHaveCount(0);
  failing = false;
  await page.getByRole("button", { name: "Réessayer" }).click();
  await expect(page.getByRole("button", { name: /Passer l'examen|Reprendre l'examen/ }).first()).toBeVisible();
});

test("lancement refusé : message de la route", async ({ page }) => {
  await page.goto("/paliers");
  await page.route("**/api/exams", (route) =>
    route.request().method() === "POST"
      ? route.fulfill({ status: 429, json: { error: "Tu pourras repasser ce palier un peu plus tard." } })
      : route.continue(),
  );
  await page
    .getByRole("button", { name: /Passer l'examen|Reprendre l'examen/ })
    .first()
    .click();
  await expect(page.getByRole("alert").getByText("Tu pourras repasser ce palier un peu plus tard.")).toBeVisible();
});

test("lancement sans réseau : message de connexion", async ({ page }) => {
  await page.goto("/paliers");
  await page.route("**/api/exams", (route) =>
    route.request().method() === "POST" ? route.abort("internetdisconnected") : route.continue(),
  );
  await page
    .getByRole("button", { name: /Passer l'examen|Reprendre l'examen/ })
    .first()
    .click();
  await expect(page.getByRole("alert").getByText(NETWORK_MESSAGE)).toBeVisible();
});
