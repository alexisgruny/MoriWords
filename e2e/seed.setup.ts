import fs from "node:fs";
import path from "node:path";

import { test as setup } from "@playwright/test";

import { addCard, createDeck, signUp, storageStateOf, withDatabase } from "./helpers";

// Seed de la base de test (recréée vide par e2e/server.mjs) : un compte par
// thème de test, le propriétaire (OWNER_EMAIL du serveur de test) et quelques
// decks. Les sessions sont enregistrées pour les tests.
setup("créer les comptes et les decks", async () => {
  fs.mkdirSync(path.join(__dirname, ".auth"), { recursive: true });

  for (const user of ["owner", "decks", "review", "auth", "detail", "kanji", "account", "exams"] as const) {
    const context = await signUp(user);
    await context.storageState({ path: storageStateOf(user) });

    if (user === "decks") {
      for (const name of ["Vocabulaire N5", "Verbes"]) {
        const deckId = await createDeck(context, name);
        await addCard(context, deckId, { lemma: "水", reading: "みず", meaning: "eau" });
      }
    }

    if (user === "review") {
      // Un deck par cas : la révision n'affiche que la première carte due.
      const people = await createDeck(context, "Écriture 人々");
      await addCard(context, people, { lemma: "人々", reading: "ひとびと", meaning: "les gens" });
      const rose = await createDeck(context, "Écriture hors JLPT");
      await addCard(context, rose, { lemma: "薔薇", reading: "ばら", meaning: "rose" });
    }

    if (user === "detail") {
      // Pages d'un deck : un deck par action qui le modifie.
      const training = await createDeck(context, "Entraînement");
      await addCard(context, training, { lemma: "水", reading: "みず", meaning: "eau" });
      await addCard(context, training, { lemma: "火", reading: "ひ", meaning: "feu" });
      for (const name of ["À renommer", "À supprimer", "À exporter", "Mots à éditer", "Mots à supprimer"]) {
        const deckId = await createDeck(context, name);
        await addCard(context, deckId, { lemma: "木", reading: "き", meaning: "arbre" });
      }
      const words = await createDeck(context, "Mots liste");
      await addCard(context, words, { lemma: "山", reading: "やま", meaning: "montagne" });
      await addCard(context, words, { lemma: "川", reading: "かわ", meaning: "rivière" });
    }

    if (user === "kanji") {
      await createDeck(context, "Kanji E2E");
    }

    await context.dispose();
  }

  // Deck « Entraînement » : cartes déjà découvertes et dues (révision
  // classique, sans le QCM des mots nouveaux).
  await withDatabase((client) =>
    client.query(
      `UPDATE "Card" SET repetitions = 2, interval = 1, "dueAt" = now() - interval '1 day'
       WHERE "deckId" IN (SELECT id FROM "Deck" WHERE name = 'Entraînement')`,
    ),
  );

  // Cartes de révision déjà découvertes (2 répétitions) : pas de QCM des mots
  // nouveaux, le mode écriture s'applique. Échéance passée : dues, 人々 la
  // plus en retard (première de « Réviser tout »).
  await withDatabase((client) =>
    client.query(
      `UPDATE "Card" SET repetitions = 2, interval = 1,
         "dueAt" = now() - (CASE WHEN lemma = '人々' THEN interval '2 days' ELSE interval '1 day' END)
       WHERE lemma IN ('人々', '薔薇')`,
    ),
  );
});
