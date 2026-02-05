-- CreateTable
CREATE TABLE "repair_updates" (
    "id" TEXT NOT NULL,
    "repairId" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "repair_updates_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "repair_updates" ADD CONSTRAINT "repair_updates_repairId_fkey" FOREIGN KEY ("repairId") REFERENCES "repairs"("id") ON DELETE CASCADE ON UPDATE CASCADE;
