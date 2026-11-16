-- CreateTable
CREATE TABLE "kanji_mark" (
    "userId" TEXT NOT NULL,
    "kanji" TEXT NOT NULL,
    "known" BOOLEAN NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "kanji_mark_pkey" PRIMARY KEY ("userId","kanji")
);

-- AddForeignKey
ALTER TABLE "kanji_mark" ADD CONSTRAINT "kanji_mark_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
