import path from "node:path";

import { type APIRequestContext, request } from "@playwright/test";
import pg from "pg";

import { E2E_BASE_URL, E2E_PASSWORD, E2E_USERS, e2eDatabaseUrl } from "./env.mjs";

export type E2eUser = keyof typeof E2E_USERS;

// Session enregistrée par le setup, réutilisée par les tests (moins de
// connexions : la route d'authentification limite à 20 essais / 15 min par IP).
export function storageStateOf(user: E2eUser): string {
  return path.join(__dirname, ".auth", `${user}.json`);
}

// Contexte HTTP connecté (cookie de session) pour préparer des données.
export async function apiAs(user: E2eUser): Promise<APIRequestContext> {
  return request.newContext({
    baseURL: E2E_BASE_URL,
    storageState: storageStateOf(user),
    extraHTTPHeaders: { Origin: E2E_BASE_URL },
  });
}

export async function signUp(user: E2eUser): Promise<APIRequestContext> {
  return signUpWith(E2E_USERS[user]);
}

// Inscription d'un compte quelconque (compte jetable d'un test).
export async function signUpWith({ name, email }: { name: string; email: string }): Promise<APIRequestContext> {
  const context = await request.newContext({ baseURL: E2E_BASE_URL, extraHTTPHeaders: { Origin: E2E_BASE_URL } });
  // better-auth limite les inscriptions (3 par 10 s en production) : attendre
  // le délai qu'il indique puis réessayer, plutôt que d'échouer.
  let response = await context.post("/api/auth/sign-up/email", { data: { name, email, password: E2E_PASSWORD } });
  for (let attempt = 0; response.status() === 429 && attempt < 3; attempt += 1) {
    const seconds = Number(response.headers()["x-retry-after"]) || 10;
    await new Promise((resolve) => setTimeout(resolve, (seconds + 1) * 1000));
    response = await context.post("/api/auth/sign-up/email", { data: { name, email, password: E2E_PASSWORD } });
  }
  if (!response.ok()) {
    throw new Error(`Inscription de ${email} refusée : ${response.status()} ${await response.text()}`);
  }
  return context;
}

// Accès direct à la base de test (vérifiée locale et suffixée _e2e), pour
// placer des cartes dans un état précis (déjà découvertes, échéance).
export async function withDatabase<T>(callback: (client: pg.Client) => Promise<T>): Promise<T> {
  const client = new pg.Client({ connectionString: e2eDatabaseUrl() });
  await client.connect();
  try {
    return await callback(client);
  } finally {
    await client.end();
  }
}

export async function createDeck(api: APIRequestContext, name: string): Promise<string> {
  const response = await api.post("/api/decks", { data: { name } });
  if (!response.ok()) throw new Error(`Deck « ${name} » non créé : ${response.status()} ${await response.text()}`);
  const { deck } = (await response.json()) as { deck: { id: string } };
  return deck.id;
}

export async function addCard(
  api: APIRequestContext,
  deckId: string,
  card: { lemma: string; reading?: string; meaning: string },
): Promise<void> {
  const response = await api.post(`/api/decks/${deckId}/cards`, { data: card });
  if (!response.ok())
    throw new Error(`Carte « ${card.lemma} » non ajoutée : ${response.status()} ${await response.text()}`);
}

// Jour local du navigateur, au format de /api/defi (jours depuis 1970, UTC).
export function todayNumber(): number {
  return Math.floor(Date.now() / 86_400_000);
}
