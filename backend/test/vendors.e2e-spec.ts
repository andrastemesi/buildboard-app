import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';
import { cleanupTestData, createAndRegisterTestUser, getAuthToken } from './test-utils';

describe('Vendors E2E', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let authToken: string;
  let userId: number;
  let vendorId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    
    prisma = app.get(PrismaService);
    
    await app.init();

    // Clean up any existing test data
    await cleanupTestData(prisma);

    // Create test user and get auth token
    const testUser = await createAndRegisterTestUser(app, prisma);
    userId = testUser!.id;
    authToken = await getAuthToken(app, testUser!.email, 'password123');

    // Create test vendor
    const vendor = await prisma.vendor.create({
      data: {
        name: 'Test Vendor',
        website: 'test.com',
        location: 'Test Country',
        description: 'A test vendor for e2e tests',
        averageRating: 0,
        reviewCount: 0,
      },
    });
    vendorId = vendor.id;
  });

  afterAll(async () => {
    await cleanupTestData(prisma);
    await prisma.$disconnect();
    await app.close();
  });

  describe('GET /vendors', () => {
    it('should return vendors without authentication', async () => {
      const response = await request(app.getHttpServer())
        .get('/vendors')
        .expect(200);

      expect(response.body).toHaveProperty('vendors');
      expect(Array.isArray(response.body.vendors)).toBe(true);
      expect(response.body.vendors.length).toBeGreaterThan(0);

      const vendor = response.body.vendors.find(v => v.id === vendorId);
      expect(vendor).toBeDefined();
      expect(vendor).toMatchObject({
        id: vendorId,
        name: 'Test Vendor',
        website: 'test.com',
        location: 'Test Country',
        description: 'A test vendor for e2e tests',
        averageRating: 0,
        reviewCount: 0,
        userRating: null,
      });
    });

    it('should return vendors with user ratings when authenticated', async () => {
      // First, create a review
      await request(app.getHttpServer())
        .post(`/vendors/${vendorId}/review`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ rating: 4 })
        .expect(201);

      const response = await request(app.getHttpServer())
        .get('/vendors')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      const vendor = response.body.vendors.find(v => v.id === vendorId);
      expect(vendor.userRating).toBe(4);
    });
  });

  describe('GET /vendors/scores', () => {
    it('should return only scores and counts', async () => {
      const response = await request(app.getHttpServer())
        .get('/vendors/scores')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('scores');
      expect(typeof response.body.scores).toBe('object');
      expect(response.body.scores[vendorId]).toBeDefined();
      expect(response.body.scores[vendorId]).toMatchObject({
        averageRating: expect.any(Number),
        reviewCount: expect.any(Number),
        userRating: expect.any(Number),
      });
    });
  });

  describe('POST /vendors/:id/review', () => {
    it('should create a review successfully', async () => {
      // Delete existing review first
      await request(app.getHttpServer())
        .delete(`/vendors/${vendorId}/review`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      const response = await request(app.getHttpServer())
        .post(`/vendors/${vendorId}/review`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ rating: 5 })
        .expect(201);

      expect(response.body).toHaveProperty('vendor');
      expect(response.body.vendor).toMatchObject({
        id: vendorId,
        averageRating: 5,
        reviewCount: 1,
        userRating: 5,
      });

      // Verify the review was created in the database
      const review = await prisma.review.findUnique({
        where: {
          userId_vendorId: {
            userId,
            vendorId,
          },
        },
      });
      expect(review).toBeDefined();
      expect(review!.rating).toBe(5);
    });

    it('should update existing review', async () => {
      const response = await request(app.getHttpServer())
        .post(`/vendors/${vendorId}/review`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ rating: 3 })
        .expect(201);

      expect(response.body.vendor).toMatchObject({
        id: vendorId,
        averageRating: 3,
        reviewCount: 1,
        userRating: 3,
      });
    });

    it('should fail without authentication', async () => {
      await request(app.getHttpServer())
        .post(`/vendors/${vendorId}/review`)
        .send({ rating: 5 })
        .expect(401);
    });

    it('should fail with invalid rating', async () => {
      await request(app.getHttpServer())
        .post(`/vendors/${vendorId}/review`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ rating: 6 })
        .expect(400);

      await request(app.getHttpServer())
        .post(`/vendors/${vendorId}/review`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ rating: 0 })
        .expect(400);
    });

    it('should fail for non-existent vendor', async () => {
      await request(app.getHttpServer())
        .post('/vendors/999/review')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ rating: 5 })
        .expect(404);
    });
  });

  describe('DELETE /vendors/:id/review', () => {
    beforeEach(async () => {
      // Ensure there's a review to delete
      await request(app.getHttpServer())
        .post(`/vendors/${vendorId}/review`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ rating: 4 });
    });

    it('should delete review successfully', async () => {
      const response = await request(app.getHttpServer())
        .delete(`/vendors/${vendorId}/review`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('vendor');
      expect(response.body.vendor).toMatchObject({
        id: vendorId,
        averageRating: 0,
        reviewCount: 0,
        userRating: null,
      });

      // Verify the review was deleted from the database
      const review = await prisma.review.findUnique({
        where: {
          userId_vendorId: {
            userId,
            vendorId,
          },
        },
      });
      expect(review).toBeNull();
    });

    it('should fail without authentication', async () => {
      await request(app.getHttpServer())
        .delete(`/vendors/${vendorId}/review`)
        .expect(401);
    });

    it('should fail for non-existent vendor', async () => {
      await request(app.getHttpServer())
        .delete('/vendors/999/review')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(404);
    });

    it('should fail when no review exists', async () => {
      // Delete the review first
      await request(app.getHttpServer())
        .delete(`/vendors/${vendorId}/review`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      // Try to delete again
      await request(app.getHttpServer())
        .delete(`/vendors/${vendorId}/review`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(404);
    });
  });

  describe('Multiple users reviews', () => {
    let user2Id: number;
    let authToken2: string;

    beforeAll(async () => {
      // Create second test user
      const testUser2 = await createAndRegisterTestUser(app, prisma, 'test2@example.com', 'testuser2');
      user2Id = testUser2!.id;
      authToken2 = await getAuthToken(app, testUser2!.email, 'password123');
    });

    afterAll(async () => {
      // Clean up second user
      await prisma.user.delete({ where: { id: user2Id } });
    });

    it('should calculate correct averages with multiple reviews', async () => {
      // User 1 rates 5
      await request(app.getHttpServer())
        .post(`/vendors/${vendorId}/review`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ rating: 5 })
        .expect(201);

      // User 2 rates 3
      const response = await request(app.getHttpServer())
        .post(`/vendors/${vendorId}/review`)
        .set('Authorization', `Bearer ${authToken2}`)
        .send({ rating: 3 })
        .expect(201);

      expect(response.body.vendor).toMatchObject({
        id: vendorId,
        averageRating: 4, // (5 + 3) / 2
        reviewCount: 2,
        userRating: 3, // User 2's rating
      });

      // Check User 1's perspective
      const user1Response = await request(app.getHttpServer())
        .get('/vendors')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      const vendor = user1Response.body.vendors.find(v => v.id === vendorId);
      expect(vendor.userRating).toBe(5); // User 1's rating
      expect(vendor.averageRating).toBe(4);
      expect(vendor.reviewCount).toBe(2);
    });
  });
});