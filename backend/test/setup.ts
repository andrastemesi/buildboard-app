import { PrismaClient } from '@prisma/client';
import { TestDatabaseUtils } from './test-utils';

const prisma = new PrismaClient();

export default async () => {
  const dbUtils = new TestDatabaseUtils(prisma);
  
  // Clean everything and reseed catalog data
  await dbUtils.cleanAllData();
  await dbUtils.seedCatalogData();
  
  await prisma.$disconnect();
};
