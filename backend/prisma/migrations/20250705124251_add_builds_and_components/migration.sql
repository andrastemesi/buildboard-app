-- CreateTable
CREATE TABLE "Case" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "manufacturer" TEXT,
    "material" TEXT,
    "color" TEXT,

    CONSTRAINT "Case_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pcb" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "manufacturer" TEXT,
    "size" TEXT,
    "hotswap" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Pcb_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Keycaps" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "manufacturer" TEXT,
    "profile" TEXT,
    "material" TEXT,

    CONSTRAINT "Keycaps_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Switches" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "manufacturer" TEXT,
    "type" TEXT,

    CONSTRAINT "Switches_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Plate" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "manufacturer" TEXT,
    "material" TEXT,

    CONSTRAINT "Plate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Stabilizers" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "manufacturer" TEXT,
    "type" TEXT,

    CONSTRAINT "Stabilizers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "builds" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" INTEGER NOT NULL,
    "caseId" INTEGER,
    "customCase" TEXT,
    "pcbId" INTEGER,
    "customPcb" TEXT,
    "keycapsId" INTEGER,
    "customKeycaps" TEXT,
    "switchesId" INTEGER,
    "customSwitches" TEXT,
    "plateId" INTEGER,
    "customPlate" TEXT,
    "stabilizersId" INTEGER,
    "customStabilizers" TEXT,

    CONSTRAINT "builds_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Case_name_key" ON "Case"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Pcb_name_key" ON "Pcb"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Keycaps_name_key" ON "Keycaps"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Switches_name_key" ON "Switches"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Plate_name_key" ON "Plate"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Stabilizers_name_key" ON "Stabilizers"("name");

-- AddForeignKey
ALTER TABLE "builds" ADD CONSTRAINT "builds_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "builds" ADD CONSTRAINT "builds_caseId_fkey" FOREIGN KEY ("caseId") REFERENCES "Case"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "builds" ADD CONSTRAINT "builds_pcbId_fkey" FOREIGN KEY ("pcbId") REFERENCES "Pcb"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "builds" ADD CONSTRAINT "builds_keycapsId_fkey" FOREIGN KEY ("keycapsId") REFERENCES "Keycaps"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "builds" ADD CONSTRAINT "builds_switchesId_fkey" FOREIGN KEY ("switchesId") REFERENCES "Switches"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "builds" ADD CONSTRAINT "builds_plateId_fkey" FOREIGN KEY ("plateId") REFERENCES "Plate"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "builds" ADD CONSTRAINT "builds_stabilizersId_fkey" FOREIGN KEY ("stabilizersId") REFERENCES "Stabilizers"("id") ON DELETE SET NULL ON UPDATE CASCADE;
