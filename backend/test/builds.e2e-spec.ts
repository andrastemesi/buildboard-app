import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';
import { User } from '@prisma/client';

describe('Builds E2E', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let accessToken: string;
  let user: User | null;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();

    prisma = app.get<PrismaService>(PrismaService);

    // Clean the database before running tests
    await prisma.build.deleteMany({});
    await prisma.user.deleteMany({});

    // Create a test user and log in
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'builds-e2e@example.com', password: 'password123' })
      .expect(201);
      
    // Get the created user from DB
    user = await prisma.user.findUnique({ where: { email: 'builds-e2e@example.com' } });
    if (!user) {
        throw new Error("Test user could not be created");
    }

    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'builds-e2e@example.com', password: 'password123' })
      .expect(201);

    accessToken = loginResponse.body.access_token;
  });

  afterAll(async () => {
    await prisma.build.deleteMany({});
    await prisma.user.deleteMany({});
    await app.close();
  });

  // Clear builds between test suites
  afterEach(async () => {
      await prisma.build.deleteMany({});
  });


  describe('/builds (POST)', () => {
    it('should create a new build for the authenticated user', () => {
      return request(app.getHttpServer())
        .post('/builds')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({ name: 'My E2E Build', description: 'A build from an E2E test' })
        .expect(201)
        .then(res => {
          expect(res.body).toEqual({
            id: expect.any(Number),
            name: 'My E2E Build',
            description: 'A build from an E2E test',
            userId: user ? user.id : -1,
            caseId: null,
            customCase: null,
            pcbId: null,
            customPcb: null,
            plateId: null,
            customPlate: null,
            stabilizersId: null,
            customStabilizers: null,
            switchesId: null,
            customSwitches: null,
            keycapsId: null,
            customKeycaps: null,
            createdAt: expect.any(String),
            updatedAt: expect.any(String),
          });
        });
    });

    it('should return 401 if not authenticated', () => {
      return request(app.getHttpServer())
        .post('/builds')
        .send({ name: 'My E2E Build', description: 'A build from an E2E test' })
        .expect(401);
    });

    it('should return 400 for invalid data', () => {
        return request(app.getHttpServer())
          .post('/builds')
          .set('Authorization', `Bearer ${accessToken}`)
          .send({ description: 'Missing name' }) // name is required
          .expect(400);
      });
  });

  describe('/builds (GET)', () => {
    it('should return all builds for the authenticated user', async () => {
      if (!user) throw new Error("Test user not created");
      // Create a build first
      await prisma.build.create({
          data: {
              name: 'Build to Find',
              description: 'A build to test GET',
              userId: user.id,
          }
      });

      return request(app.getHttpServer())
        .get('/builds')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .then(res => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBe(1);
          expect(res.body[0].name).toBe('Build to Find');
        });
    });

    it('should return 401 if not authenticated', () => {
      return request(app.getHttpServer())
        .get('/builds')
        .expect(401);
    });
  });

  describe('/builds/gallery (GET)', () => {
    it('should return all builds from all users', async () => {
      if (!user) throw new Error("Test user not created");

      // Create a build for the main test user
      await prisma.build.create({
          data: {
              name: 'Main User Build',
              description: 'A build for the gallery test',
              userId: user.id,
          }
      });

      // Create another user and a build for them
      const otherUser = await prisma.user.create({
        data: { email: 'gallery-user@example.com', password: 'password' }
      });
      await prisma.build.create({
          data: { name: 'Other User Build', userId: otherUser.id }
      });

      return request(app.getHttpServer())
        .get('/builds/gallery')
        .expect(200)
        .then(res => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBe(2);
          // Check that both build names are present
          const names = res.body.map(b => b.name);
          expect(names).toContain('Main User Build');
          expect(names).toContain('Other User Build');
        });
    });
  });

  describe('/builds/:id (GET)', () => {
    it('should return a single build by its ID', async () => {
        if (!user) throw new Error("Test user not created");
        const build = await prisma.build.create({
            data: { name: 'Build To Find By ID', description: 'Details', userId: user.id }
        });

      return request(app.getHttpServer())
        .get(`/builds/${build.id}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .then(res => {
          expect(res.body.id).toBe(build.id);
          expect(res.body.name).toBe('Build To Find By ID');
        });
    });

    it('should return 404 if build does not exist', () => {
      return request(app.getHttpServer())
        .get('/builds/999999')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(404);
    });

    it('should return 404 if build belongs to another user', async () => {
        // Create another user and a build for them
        const otherUser = await prisma.user.create({
            data: { email: 'other@user.com', password: 'password' }
        });
        const otherBuild = await prisma.build.create({
            data: { name: 'Other User Build', userId: otherUser.id }
        });

        // Try to access it with the main test user's token
        return request(app.getHttpServer())
            .get(`/builds/${otherBuild.id}`)
            .set('Authorization', `Bearer ${accessToken}`)
            .expect(404);
    });
  });

  describe('/builds/:id (PATCH)', () => {
    it('should update a build', async () => {
        if (!user) throw new Error("Test user not created");
        const build = await prisma.build.create({
            data: { name: 'Build To Update', description: 'Old Description', userId: user.id }
        });
        
        return request(app.getHttpServer())
            .patch(`/builds/${build.id}`)
            .set('Authorization', `Bearer ${accessToken}`)
            .send({ description: 'New Description' })
            .expect(200)
            .then(res => {
                expect(res.body.id).toBe(build.id);
                expect(res.body.description).toBe('New Description');
            });
    });

    it('should return 404 when trying to update a non-existent build', () => {
        return request(app.getHttpServer())
            .patch('/builds/999999')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({ description: 'New Description' })
            .expect(404);
    });
  });

  describe('/builds/:id (DELETE)', () => {
    it('should delete a build', async () => {
        if (!user) throw new Error("Test user not created");
        const build = await prisma.build.create({
            data: { name: 'Build To Delete', description: 'To be deleted', userId: user.id }
        });

        await request(app.getHttpServer())
            .delete(`/builds/${build.id}`)
            .set('Authorization', `Bearer ${accessToken}`)
            .expect(200);

        // Verify it's gone
        return request(app.getHttpServer())
            .get(`/builds/${build.id}`)
            .set('Authorization', `Bearer ${accessToken}`)
            .expect(404);
    });

    it('should return 404 when trying to delete a non-existent build', () => {
        return request(app.getHttpServer())
            .delete('/builds/999999')
            .set('Authorization', `Bearer ${accessToken}`)
            .expect(404);
    });
  });

}); 