-- CreateTable
CREATE TABLE "game_score" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "game" TEXT NOT NULL,
    "score" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "game_score_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "game_score_game_score_idx" ON "game_score"("game", "score");

-- CreateIndex
CREATE INDEX "game_score_userId_game_idx" ON "game_score"("userId", "game");

-- AddForeignKey
ALTER TABLE "game_score" ADD CONSTRAINT "game_score_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
