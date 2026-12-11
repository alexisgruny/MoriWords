// Bases de test locales dédiées, partagées par Vitest (suffixe _test) et les
// tests end-to-end (suffixe _e2e). Garde-fou : jamais la base de dev
// (DATABASE_URL de .env), jamais une base distante.
// Pas d'import.meta : Playwright recompile ce fichier en CommonJS.
import fs from "node:fs";
import path from "node:path";

import dotenv from "dotenv";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

// URL de la base de test : `override` si fournie (E2E_DATABASE_URL,
// TEST_DATABASE_URL), sinon la base locale de .env avec le nom
// « <base>_<suffixe> ». Refusée si elle n'est pas locale ou mal nommée.
export function localTestDatabaseUrl(suffix, override) {
  let raw = override;
  if (!raw) {
    const envFile = path.join(process.cwd(), ".env");
    const devUrl = fs.existsSync(envFile) ? dotenv.parse(fs.readFileSync(envFile)).DATABASE_URL : undefined;
    if (!devUrl) throw new Error(`Base de test (${suffix}) : DATABASE_URL absente de .env.`);
    const url = new URL(devUrl);
    url.pathname = `/${url.pathname.slice(1)}_${suffix}`;
    url.search = "";
    raw = url.toString();
  }
  assertSafeTestDatabaseUrl(raw, suffix);
  return raw;
}

export function assertSafeTestDatabaseUrl(raw, suffix) {
  const url = new URL(raw);
  const name = url.pathname.slice(1);
  if (!LOCAL_HOSTS.has(url.hostname)) {
    throw new Error(`Base de test refusée : hôte non local (${url.hostname}).`);
  }
  if (!new RegExp(`^[a-z0-9_]+_${suffix}$`, "i").test(name)) {
    throw new Error(`Base de test refusée : le nom doit finir par _${suffix} (${name}).`);
  }
}

// Crée la base si besoin (connexion à la base « postgres » du même serveur).
// drop : la recrée vide (tests end-to-end).
export async function ensureTestDatabase(raw, suffix, { drop = false } = {}) {
  assertSafeTestDatabaseUrl(raw, suffix);
  const { default: pg } = await import("pg");
  const url = new URL(raw);
  const name = url.pathname.slice(1);
  url.pathname = "/postgres";
  const client = new pg.Client({ connectionString: url.toString() });
  await client.connect();
  try {
    // Nom vérifié ci-dessus (lettres, chiffres, _) : pas d'injection possible.
    if (drop) await client.query(`DROP DATABASE IF EXISTS "${name}" WITH (FORCE)`);
    const { rowCount } = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [name]);
    if (!rowCount) await client.query(`CREATE DATABASE "${name}"`);
  } finally {
    await client.end();
  }
}
