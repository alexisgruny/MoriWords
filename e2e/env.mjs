// Environnement des tests end-to-end : base dédiée, port à part, aucun secret.
// Partagé par le serveur de test (server.mjs) et les tests (seed, comptes).
import fs from "node:fs";
import path from "node:path";

import dotenv from "dotenv";

// Racine du projet : Playwright et e2e/server.mjs sont lancés depuis elle.
// (Pas d'import.meta : Playwright recompile ce fichier en CommonJS.)
const root = process.cwd();

export const E2E_PORT = 3100;
export const E2E_BASE_URL = `http://localhost:${E2E_PORT}`;

// Comptes créés à chaque lancement (base remise à zéro).
export const E2E_PASSWORD = "e2e-mot-de-passe-123";
export const E2E_USERS = {
  owner: { name: "Propriétaire E2E", email: "owner@e2e.test" },
  decks: { name: "Decks E2E", email: "decks@e2e.test" },
  review: { name: "Révision E2E", email: "review@e2e.test" },
  auth: { name: "Connexion E2E", email: "auth@e2e.test" },
};

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

// Base de test : E2E_DATABASE_URL si fournie, sinon la base locale de .env
// avec le nom « <base>_e2e ». Refuse tout ce qui n'est pas local et suffixé
// _e2e : jamais la base de dev, jamais la prod.
export function e2eDatabaseUrl() {
  let raw = process.env.E2E_DATABASE_URL;
  if (!raw) {
    const envFile = path.join(root, ".env");
    const devUrl = fs.existsSync(envFile) ? dotenv.parse(fs.readFileSync(envFile)).DATABASE_URL : undefined;
    if (!devUrl) throw new Error("E2E : ni E2E_DATABASE_URL ni DATABASE_URL dans .env.");
    const url = new URL(devUrl);
    url.pathname = `/${url.pathname.slice(1)}_e2e`;
    url.search = "";
    raw = url.toString();
  }
  assertSafeDatabaseUrl(raw);
  return raw;
}

export function assertSafeDatabaseUrl(raw) {
  const url = new URL(raw);
  const name = url.pathname.slice(1);
  if (!LOCAL_HOSTS.has(url.hostname)) {
    throw new Error(`E2E : base refusée, hôte non local (${url.hostname}).`);
  }
  if (!/^[a-z0-9_]+_e2e$/i.test(name)) {
    throw new Error(`E2E : base refusée, le nom doit finir par _e2e (${name}).`);
  }
}

// Variables du serveur de test. Posées dans le processus, elles l'emportent
// sur .env (Next ne remplace pas une variable déjà définie, même vide) : pas
// de clé Claude, d'ElevenLabs, d'Unsplash, de Resend ni de Google.
export function e2eServerEnv() {
  const databaseUrl = e2eDatabaseUrl();
  return {
    ...process.env,
    DATABASE_URL: databaseUrl,
    // Lue en priorité par prisma7.config.ts : doit pointer sur la base de test.
    DATABASE_URL_UNPOOLED: databaseUrl,
    BETTER_AUTH_URL: E2E_BASE_URL,
    BETTER_AUTH_SECRET: "e2e-secret-local-uniquement-0123456789abcdef",
    NEXT_PUBLIC_SITE_URL: E2E_BASE_URL,
    OWNER_EMAIL: E2E_USERS.owner.email,
    ANTHROPIC_API_KEY: "",
    // Filet de sécurité : un appel à Claude oublié n'irait nulle part.
    ANTHROPIC_BASE_URL: "http://127.0.0.1:9",
    ELEVENLABS_API_KEY: "",
    ELEVENLABS_JAPANESE_VOICE_ID: "",
    UNSPLASH_ACCESS_KEY: "",
    RESEND_API_KEY: "",
    EMAIL_FROM: "",
    GOOGLE_CLIENT_ID: "",
    GOOGLE_CLIENT_SECRET: "",
    CRON_SECRET: "",
    TESTER_INVITE_CODES: "",
    NEXT_TELEMETRY_DISABLED: "1",
  };
}
