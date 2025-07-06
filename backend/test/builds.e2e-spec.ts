import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Builds E2E', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let accessToken: string;
  let userId: number;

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
    const registerResponse = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'builds-e2e@example.com', password: 'password123' })
      .expect(201);

    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'builds-e2e@example.com', password: 'password123' })
      .expect(201);

    accessToken = loginResponse.body.access_token;

    // Get user id for later checks
    const user = await prisma.user.findUnique({ where: { email: 'builds-e2e@example.com' } });
    if (user) {
        userId = user.id;
    }
  });

  afterAll(async () => {
    await prisma.build.deleteMany({});
    await prisma.user.deleteMany({});
    await app.close();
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
            userId: userId,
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
    let buildId: number;

    beforeAll(async () => {
        const res = await request(app.getHttpServer())
            .post('/builds')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({ name: 'Build To Find', description: 'A build to test GET' });
        buildId = res.body.id;
    });

    it('should return all builds for the authenticated user', async () => {
      return request(app.getHttpServer())
        .get('/builds')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .then(res => {
          expect(Array.isArray(res.body)).toBe(true);
          expect(res.body.length).toBeGreaterThan(0);
          const foundBuild = res.body.find(b => b.id === buildId);
          expect(foundBuild).toBeDefined();
          expect(foundBuild.name).toBe('Build To Find');
        });
    });

    it('should return 401 if not authenticated', () => {
      return request(app.getHttpServer())
        .get('/builds')
        .expect(401);
    });
  });

  describe('/builds/:id (GET)', () => {
    let buildId: number;

    beforeAll(async () => {
        const res = await request(app.getHttpServer())
            .post('/builds')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({ name: 'Build To Find By ID', description: 'Details' });
        buildId = res.body.id;
    });

    it('should return a single build by its ID', () => {
      return request(app.getHttpServer())
        .get(`/builds/${buildId}`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .then(res => {
          expect(res.body.id).toBe(buildId);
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
        await request(app.getHttpServer())
            .post('/auth/register')
            .send({ email: 'otheruser@example.com', password: 'password123' });
        
        const otherLoginRes = await request(app.getHttpServer())
            .post('/auth/login')
            .send({ email: 'otheruser@example.com', password: 'password123' });
        const otherToken = otherLoginRes.body.access_token;
        
        const otherBuildRes = await request(app.getHttpServer())
            .post('/builds')
            .set('Authorization', `Bearer ${otherToken}`)
            .send({ name: 'Other User Build' });
        const otherBuildId = otherBuildRes.body.id;

        // Try to access it with the main test user's token
        return request(app.getHttpServer())
            .get(`/builds/${otherBuildId}`)
            .set('Authorization', `Bearer ${accessToken}`)
            .expect(404); // Service returns null, which controller returns as 404
    });
  });

  describe('/builds/:id (PATCH)', () => {
    let buildId: number;
    beforeAll(async () => {
        const res = await request(app.getHttpServer())
            .post('/builds')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({ name: 'Build To Update', description: 'Old Description' });
        buildId = res.body.id;
    });

    it('should update a build', () => {
        return request(app.getHttpServer())
            .patch(`/builds/${buildId}`)
            .set('Authorization', `Bearer ${accessToken}`)
            .send({ description: 'New Description' })
            .expect(200)
            .then(res => {
                expect(res.body.id).toBe(buildId);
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
    let buildId: number;
    beforeAll(async () => {
        const res = await request(app.getHttpServer())
            .post('/builds')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({ name: 'Build To Delete', description: 'To be deleted' });
        buildId = res.body.id;
    });

    it('should delete a build', async () => {
        await request(app.getHttpServer())
            .delete(`/builds/${buildId}`)
            .set('Authorization', `Bearer ${accessToken}`)
            .expect(200);

        // Verify it's gone
        return request(app.getHttpServer())
            .get(`/builds/${buildId}`)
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