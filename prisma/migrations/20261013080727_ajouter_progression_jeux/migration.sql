-- CreateTable
CREATE TABLE "game_progress" (
    "userId" TEXT NOT NULL,
    "achievements" JSONB NOT NULL,
    "records" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "game_progress_pkey" PRIMARY KEY ("userId")
);

-- AddForeignKey
ALTER TABLE "game_progress" ADD CONSTRAINT "game_progress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
