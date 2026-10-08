-- CreateTable
CREATE TABLE "PlatformVisit" (
    "userId" TEXT NOT NULL,
    "platform" TEXT NOT NULL,
    "day" TEXT NOT NULL,

    CONSTRAINT "PlatformVisit_pkey" PRIMARY KEY ("userId","platform","day")
);

-- CreateIndex
CREATE INDEX "PlatformVisit_day_idx" ON "PlatformVisit"("day");

-- AddForeignKey
ALTER TABLE "PlatformVisit" ADD CONSTRAINT "PlatformVisit_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
