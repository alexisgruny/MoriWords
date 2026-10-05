-- Decks officiels JLPT suivis par un utilisateur (contenu tiré des leçons).
ALTER TABLE "Deck" ADD COLUMN "officialId" TEXT;

CREATE UNIQUE INDEX "Deck_userId_officialId_key" ON "Deck"("userId", "officialId");
