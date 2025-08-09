import { PrismaService } from '../src/prisma/prisma.service';
import { PrismaClient } from '@prisma/client';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';

export class TestDatabaseUtils {
  constructor(private prisma: PrismaService | PrismaClient) {}

  /**
   * Clean all user-generated data while preserving catalog data
   */
  async cleanUserData() {
    await this.prisma.$transaction([
      this.prisma.userReport.deleteMany(),
      this.prisma.report.deleteMany(),
      this.prisma.vote.deleteMany(),
      this.prisma.build.deleteMany(),
      this.prisma.review.deleteMany(),
      this.prisma.user.deleteMany(),
    ]);
  }

  /**
   * Clean everything including catalog data
   */
  async cleanAllData() {
    await this.prisma.$transaction([
      this.prisma.userReport.deleteMany(),
      this.prisma.report.deleteMany(),
      this.prisma.vote.deleteMany(),
      this.prisma.build.deleteMany(),
      this.prisma.review.deleteMany(),
      this.prisma.vendor.deleteMany(),
      this.prisma.user.deleteMany(),
      this.prisma.case.deleteMany(),
      this.prisma.pcb.deleteMany(),
      this.prisma.plate.deleteMany(),
      this.prisma.stabilizers.deleteMany(),
      this.prisma.switches.deleteMany(),
      this.prisma.keycaps.deleteMany(),
    ]);
  }

  /**
   * Seed catalog data
   */
  async seedCatalogData() {
    await this.prisma.case.createMany({
      data: [
        { name: 'Tofu60', manufacturer: 'KBDFans' },
        { name: 'Bakeneko60', manufacturer: 'CannonKeys' },
        { name: 'Blade65', manufacturer: 'KBDfans' },
      ],
    });

    await this.prisma.pcb.createMany({
      data: [
        { name: 'DZ60RGB', manufacturer: 'KBDFans', size: '60%', hotswap: true },
        { name: 'KBD67 Rev2', manufacturer: 'KBDFans', size: '65%', hotswap: false },
        { name: 'Discipline65', manufacturer: 'CFTKB', size: '65%', hotswap: false },
      ],
    });

    await this.prisma.plate.createMany({
      data: [
        { name: 'DZ60 Plate', manufacturer: 'KBDFans', material: 'Aluminum' },
        { name: 'KBD67 Lite Plate', manufacturer: 'KBDFans', material: 'Polycarbonate' },
        { name: 'Tofu60 Plate', manufacturer: 'KBDFans', material: 'Brass' },
      ],
    });

    await this.prisma.stabilizers.createMany({
      data: [
        { name: 'Durock V2', manufacturer: 'Durock', type: 'Screw-in' },
        { name: 'GMK', manufacturer: 'GMK', type: 'Screw-in' },
        { name: 'C3 Equalz', manufacturer: 'C3 Equalz', type: 'Screw-in' },
      ],
    });

    await this.prisma.switches.createMany({
      data: [
        { name: 'Gateron Ink Black', manufacturer: 'Gateron', type: 'Linear' },
        { name: 'Holy Panda', manufacturer: 'Drop', type: 'Tactile' },
        { name: 'Kailh Box Jade', manufacturer: 'Kailh', type: 'Clicky' },
      ],
    });

    await this.prisma.keycaps.createMany({
      data: [
        { name: 'GMK Oblivion', manufacturer: 'GMK', profile: 'Cherry', material: 'ABS' },
        { name: 'ePBT Kuro Shiro', manufacturer: 'ePBT', profile: 'Cherry', material: 'PBT' },
      ],
    });
  }
}

/**
 * Generate unique test data to avoid conflicts between parallel tests
 */
export class TestDataGenerator {
  private static testCounter = 0;
  private static getUniqueId() {
    return `${Date.now()}-${++this.testCounter}-${Math.random().toString(36).substr(2, 9)}`;
  }

  static createUniqueTestUser(overrides: Partial<{ email: string; password: string; username: string }> = {}) {
    const uniqueId = this.getUniqueId();
    return {
      email: overrides.email || `test-user-${uniqueId}@example.com`,
      password: overrides.password || 'testpassword123',
      username: overrides.username || `testuser-${uniqueId}`,
    };
  }

  static createUniqueBuildData(userId: number, overrides: Partial<{ name: string; description: string }> = {}) {
    const uniqueId = this.getUniqueId();
    return {
      name: overrides.name || `Test Build ${uniqueId}`,
      description: overrides.description || `Build created for testing ${uniqueId}`,
      userId,
    };
  }
}

/**
 * Utility functions for e2e tests
 */
export async function cleanupTestData(prisma: PrismaService): Promise<void> {
  const dbUtils = new TestDatabaseUtils(prisma);
  await dbUtils.cleanUserData();
}

export async function createTestUser(
  prisma: PrismaService, 
  email?: string, 
  username?: string
) {
  const userData = TestDataGenerator.createUniqueTestUser({ 
    email, 
    username, 
    password: 'password123' 
  });
  
  return await prisma.user.create({
    data: userData,
  });
}

export async function createAndRegisterTestUser(
  app: INestApplication,
  prisma: PrismaService, 
  email?: string, 
  username?: string
) {
  const userData = TestDataGenerator.createUniqueTestUser({ 
    email, 
    username, 
    password: 'password123' 
  });
  
  // Register the user via API
  await request(app.getHttpServer())
    .post('/auth/register')
    .send({ 
      email: userData.email, 
      password: userData.password,
      username: userData.username 
    })
    .expect(201);
    
  // Return the user data from database
  return await prisma.user.findUnique({
    where: { email: userData.email }
  });
}

export async function getAuthToken(
  app: INestApplication, 
  email: string, 
  password: string
): Promise<string> {
  const response = await request(app.getHttpServer())
    .post('/auth/login')
    .send({ email, password })
    .expect(201);
  
  return response.body.access_token;
}