import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Authentication E2E', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();

    prisma = app.get<PrismaService>(PrismaService);
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(async () => {
    // Clear the user table before each test
    await prisma.report.deleteMany({});
    await prisma.vote.deleteMany({});
    await prisma.build.deleteMany({});
    await prisma.user.deleteMany({});
  });

  describe('/auth/register (POST)', () => {
    it('should register a new user and return a 201', () => {
      return request(app.getHttpServer())
        .post('/auth/register')
        .send({ email: 'test-e2e@example.com', password: 'password123' })
        .expect(201);
    });

    it('should not register a user with an existing email and return a 409', async () => {
      await request(app.getHttpServer())
        .post('/auth/register')
        .send({ email: 'test-e2e-conflict@example.com', password: 'password123' })
        .expect(201);
      
      return request(app.getHttpServer())
        .post('/auth/register')
        .send({ email: 'test-e2e-conflict@example.com', password: 'password123' })
        .expect(409);
    });
    
    it('should return 400 for invalid data', () => {
        return request(app.getHttpServer())
        .post('/auth/register')
        .send({ email: 'not-an-email', password: '123' })
        .expect(400);
    });
  });

  describe('/auth/login (POST)', () => {
    it('should log in a user and return an access token', async () => {
      // First, create a user to log in with
      await request(app.getHttpServer())
        .post('/auth/register')
        .send({ email: 'test-login@example.com', password: 'password123' });

      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'test-login@example.com', password: 'password123' })
        .expect(201);

      expect(response.body).toHaveProperty('access_token');
    });

    it('should not log in with wrong credentials and return 401', () => {
        return request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'test-login@example.com', password: 'wrongpassword' })
        .expect(401);
    });
  });

  describe('/users/me (GET)', () => {
    it('should not allow access to unauthenticated users and return 401', () => {
        return request(app.getHttpServer())
            .get('/users/me')
            .expect(401);
    });

    it('should return the user profile for an authenticated user', async () => {
      // Register and log in to get a token
      await request(app.getHttpServer())
        .post('/auth/register')
        .send({ email: 'test-me@example.com', password: 'password123' });

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'test-me@example.com', password: 'password123' });
      
      const token = loginResponse.body.access_token;

      const profileResponse = await request(app.getHttpServer())
        .get('/users/me')
        .set('Authorization', `Bearer ${token}`)
        .expect(200);
      
      expect(profileResponse.body).toMatchObject({
        id: expect.any(Number),
        email: 'test-me@example.com',
        username: expect.any(String),
        profilePicture: null,
        createdAt: expect.any(String),
        updatedAt: expect.any(String),
      });
    });
  });
});
