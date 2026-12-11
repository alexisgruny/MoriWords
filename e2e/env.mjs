// Environnement des tests end-to-end : base dédiée, port à part, aucun secret.
// Partagé par le serveur de test (server.mjs) et les tests (seed, comptes).
import { assertSafeTestDatabaseUrl, localTestDatabaseUrl } from "../scripts/test-database.mjs";

export const E2E_PORT = 3100;
export const E2E_BASE_URL = `http://localhost:${E2E_PORT}`;

// Comptes créés à chaque lancement (base remise à zéro).
export const E2E_PASSWORD = "e2e-mot-de-passe-123";
export const E2E_USERS = {
  owner: { name: "Propriétaire E2E", email: "owner@e2e.test" },
  decks: { name: "Decks E2E", email: "decks@e2e.test" },
  review: { name: "Révision E2E", email: "review@e2e.test" },
  auth: { name: "Connexion E2E", email: "auth@e2e.test" },
  detail: { name: "Détail E2E", email: "detail@e2e.test" },
  kanji: { name: "Kanji E2E", email: "kanji@e2e.test" },
  account: { name: "Compte E2E", email: "account@e2e.test" },
  exams: { name: "Paliers E2E", email: "exams@e2e.test" },
};

// Base de test : E2E_DATABASE_URL si fournie, sinon la base locale de .env
// avec le nom « <base>_e2e ». Refuse tout ce qui n'est pas local et suffixé
// _e2e : jamais la base de dev, jamais la prod.
export function e2eDatabaseUrl() {
  return localTestDatabaseUrl("e2e", process.env.E2E_DATABASE_URL);
}

export function assertSafeDatabaseUrl(raw) {
  assertSafeTestDatabaseUrl(raw, "e2e");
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
