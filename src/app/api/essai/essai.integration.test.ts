// Vraie DB Postgres (cache de traduction en lecture seule) et vrai découpage
// kuromoji ; aucun appel à Claude : l'essai n'en fait jamais.
import { afterAll, describe, expect, it } from "vitest";

import { prisma } from "@/lib/db/prisma";
import { POST } from "./route";

const post = (body: unknown) =>
  POST(
    new Request("http://localhost/api/essai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );

type TrialToken = { surface: string; lemma: string; meaning: string | null; grammatical: boolean };

afterAll(async () => {
  await prisma.$disconnect();
});

describe("POST /api/essai", () => {
  it("découpe la phrase et donne le sens des mots connus, sans compte", async () => {
    const response = await post({ text: "学校へ行きました。" });
    const { tokens } = (await response.json()) as { tokens: TrialToken[] };

    expect(response.status).toBe(200);
    expect(tokens.find((token) => token.lemma === "学校")?.meaning).toBe("école");
    expect(tokens.find((token) => token.surface === "へ")?.grammatical).toBe(true);
    // La ponctuation n'est pas un mot.
    expect(tokens.some((token) => token.surface === "。")).toBe(false);
  });

  it("refuse un texte vide ou trop long", async () => {
    expect((await post({ text: "  " })).status).toBe(400);
    expect((await post({ text: "あ".repeat(201) })).status).toBe(400);
    expect((await post(null)).status).toBe(400);
  });
});
