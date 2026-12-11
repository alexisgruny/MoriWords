import { assertSafeTestDatabaseUrl } from "./scripts/test-database.mjs";

// Seconde barrière, avant chaque fichier de test : la base vue par les tests
// est locale et finit par _test. Jamais la base de dev ni la prod.
if (process.env.DATABASE_URL) {
  assertSafeTestDatabaseUrl(process.env.DATABASE_URL, "test");
}
