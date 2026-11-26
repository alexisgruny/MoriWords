import { expect, test } from "@playwright/test";

import { apiAs, storageStateOf, todayNumber } from "./helpers";

// Tirages à graine : même jour ou même tentative, mêmes questions.

test("défi du jour : même date, mêmes questions (avant et après mise en base)", async ({ request }) => {
  const day = todayNumber();
  const first = await request.get(`/api/defi?jour=${day}`);
  expect(first.ok()).toBe(true);
  const second = await request.get(`/api/defi?jour=${day}`);
  const [a, b] = [await first.json(), await second.json()];
  expect(a.items.length).toBeGreaterThan(0);
  expect(b).toEqual(a);
});

test("défi du jour : un jour trop lointain est refusé", async ({ request }) => {
  const response = await request.get(`/api/defi?jour=${todayNumber() + 5}`);
  expect(response.ok()).toBe(false);
});

test.describe("connecté", () => {
  test.use({ storageState: storageStateOf("review") });

  test("la page du défi affiche ses questions", async ({ page }) => {
    await page.goto("/defi");
    await expect(page.locator("main")).toBeVisible();
    await expect(page.getByText("Page introuvable")).toHaveCount(0);
  });

  test("examen blanc : relancer le palier en cours redonne les mêmes questions", async () => {
    const api = await apiAs("review");
    const start = await api.post("/api/exams", { data: { level: "N5" } });
    expect(start.status()).toBe(201);
    const first = (await start.json()) as { attemptId: string; questions: unknown[] };
    expect(first.questions.length).toBeGreaterThan(0);

    // Tentative en cours : reconstruite depuis sa graine enregistrée.
    const again = await api.post("/api/exams", { data: { level: "N5" } });
    const second = (await again.json()) as { attemptId: string; questions: unknown[] };
    expect(second.attemptId).toBe(first.attemptId);
    expect(second.questions).toEqual(first.questions);
    await api.dispose();
  });
});
