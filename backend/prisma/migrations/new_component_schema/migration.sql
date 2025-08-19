-- Enhanced component tables migration
-- This migration will drop and recreate component tables with enhanced schema
-- Also updates the builds table to support new multi-step flow

-- Drop existing component tables and their foreign key constraints
ALTER TABLE "builds" DROP CONSTRAINT IF EXISTS "builds_caseId_fkey";
ALTER TABLE "builds" DROP CONSTRAINT IF EXISTS "builds_pcbId_fkey";
ALTER TABLE "builds" DROP CONSTRAINT IF EXISTS "builds_keycapsId_fkey";
ALTER TABLE "builds" DROP CONSTRAINT IF EXISTS "builds_switchesId_fkey";
ALTER TABLE "builds" DROP CONSTRAINT IF EXISTS "builds_plateId_fkey";
ALTER TABLE "builds" DROP CONSTRAINT IF EXISTS "builds_stabilizersId_fkey";

-- Drop existing component tables
DROP TABLE IF EXISTS "Case";
DROP TABLE IF EXISTS "Pcb";
DROP TABLE IF EXISTS "Keycaps";
DROP TABLE IF EXISTS "Switches";
DROP TABLE IF EXISTS "Plate";
DROP TABLE IF EXISTS "Stabilizers";

-- Create enhanced Case table
CREATE TABLE "Case" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "layoutSize" TEXT NOT NULL,
    "mountingStyle" TEXT NOT NULL,
    "caseMaterial" TEXT NOT NULL,
    "caseFinish" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Case_pkey" PRIMARY KEY ("id")
);

-- Create enhanced PCB table
CREATE TABLE "Pcb" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "layoutSize" TEXT NOT NULL,
    "layoutStandard" TEXT NOT NULL,
    "layoutSupport" TEXT NOT NULL,
    "switchPins" TEXT NOT NULL,
    "encoderSupport" BOOLEAN NOT NULL DEFAULT false,
    "firmware" TEXT NOT NULL,
    "hotswap" BOOLEAN NOT NULL DEFAULT false,
    "wirelessSupport" BOOLEAN NOT NULL DEFAULT false,
    "rgbSupport" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Pcb_pkey" PRIMARY KEY ("id")
);

-- Create enhanced Plate table
CREATE TABLE "Plate" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "formFactor" TEXT NOT NULL,
    "mountingStyle" TEXT NOT NULL,
    "materialsAvailable" TEXT NOT NULL,
    "layoutSupport" TEXT NOT NULL,
    "stabilizerType" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Plate_pkey" PRIMARY KEY ("id")
);

-- Create enhanced Keycaps table
CREATE TABLE "Keycaps" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "profile" TEXT NOT NULL,
    "material" TEXT NOT NULL,
    "legendMethod" TEXT NOT NULL,
    "isBacklit" BOOLEAN NOT NULL DEFAULT false,
    "stemStyle" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Keycaps_pkey" PRIMARY KEY ("id")
);

-- Create enhanced Switches table
CREATE TABLE "Switches" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "switchType" TEXT NOT NULL,
    "stemType" TEXT NOT NULL,
    "mountingType" TEXT NOT NULL,
    "factoryLubed" BOOLEAN NOT NULL DEFAULT false,
    "ledCompatibility" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Switches_pkey" PRIMARY KEY ("id")
);

-- Create enhanced Stabilizers table
CREATE TABLE "Stabilizers" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "mountingStyle" TEXT NOT NULL,
    "layoutSize" TEXT NOT NULL,
    "material" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Stabilizers_pkey" PRIMARY KEY ("id")
);

-- Add unique constraints
CREATE UNIQUE INDEX "Case_name_key" ON "Case"("name");
CREATE UNIQUE INDEX "Pcb_name_key" ON "Pcb"("name");
CREATE UNIQUE INDEX "Plate_name_key" ON "Plate"("name");
CREATE UNIQUE INDEX "Keycaps_name_key" ON "Keycaps"("name");
CREATE UNIQUE INDEX "Switches_name_key" ON "Switches"("name");
CREATE UNIQUE INDEX "Stabilizers_name_key" ON "Stabilizers"("name");

-- Add performance indexes
CREATE INDEX "Case_layoutSize_idx" ON "Case"("layoutSize");
CREATE INDEX "Case_mountingStyle_idx" ON "Case"("mountingStyle");
CREATE INDEX "Case_caseMaterial_idx" ON "Case"("caseMaterial");
CREATE INDEX "Pcb_layoutSize_idx" ON "Pcb"("layoutSize");
CREATE INDEX "Pcb_layoutStandard_idx" ON "Pcb"("layoutStandard");
CREATE INDEX "Pcb_hotswap_idx" ON "Pcb"("hotswap");
CREATE INDEX "Plate_formFactor_idx" ON "Plate"("formFactor");
CREATE INDEX "Plate_mountingStyle_idx" ON "Plate"("mountingStyle");
CREATE INDEX "Keycaps_profile_idx" ON "Keycaps"("profile");
CREATE INDEX "Keycaps_material_idx" ON "Keycaps"("material");
CREATE INDEX "Keycaps_legendMethod_idx" ON "Keycaps"("legendMethod");
CREATE INDEX "Switches_switchType_idx" ON "Switches"("switchType");
CREATE INDEX "Switches_stemType_idx" ON "Switches"("stemType");
CREATE INDEX "Switches_factoryLubed_idx" ON "Switches"("factoryLubed");
CREATE INDEX "Stabilizers_mountingStyle_idx" ON "Stabilizers"("mountingStyle");
CREATE INDEX "Stabilizers_layoutSize_idx" ON "Stabilizers"("layoutSize");

-- Update builds table with new fields for multi-step flow
ALTER TABLE "builds" ADD COLUMN "pcbPartOfKit" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "builds" ADD COLUMN "platePartOfKit" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "builds" ADD COLUMN "switchesPartOfKit" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "builds" ADD COLUMN "keycapsPartOfKit" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "builds" ADD COLUMN "stabilizersPartOfKit" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "builds" ADD COLUMN "totalPrice" TEXT;
ALTER TABLE "builds" ADD COLUMN "photos" TEXT[];
ALTER TABLE "builds" ADD COLUMN "tags" TEXT[];

-- Re-add foreign key constraints
ALTER TABLE "builds" ADD CONSTRAINT "builds_caseId_fkey" FOREIGN KEY ("caseId") REFERENCES "Case"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "builds" ADD CONSTRAINT "builds_pcbId_fkey" FOREIGN KEY ("pcbId") REFERENCES "Pcb"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "builds" ADD CONSTRAINT "builds_keycapsId_fkey" FOREIGN KEY ("keycapsId") REFERENCES "Keycaps"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "builds" ADD CONSTRAINT "builds_switchesId_fkey" FOREIGN KEY ("switchesId") REFERENCES "Switches"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "builds" ADD CONSTRAINT "builds_plateId_fkey" FOREIGN KEY ("plateId") REFERENCES "Plate"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "builds" ADD CONSTRAINT "builds_stabilizersId_fkey" FOREIGN KEY ("stabilizersId") REFERENCES "Stabilizers"("id") ON DELETE SET NULL ON UPDATE CASCADE;