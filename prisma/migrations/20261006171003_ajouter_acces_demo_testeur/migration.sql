-- AlterTable
ALTER TABLE "Feedback" ADD COLUMN     "kind" TEXT NOT NULL DEFAULT 'avis';

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "access" TEXT NOT NULL DEFAULT 'demo';
