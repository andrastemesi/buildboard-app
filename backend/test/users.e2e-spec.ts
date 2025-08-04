import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';
import { UsernameGeneratorService } from '../src/utils/username-generator.service';
import * as bcrypt from 'bcrypt';

describe('Users Settings (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let usernameGenerator: UsernameGeneratorService;
  let authToken: string;
  let userId: number;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    prisma = moduleFixture.get<PrismaService>(PrismaService);
    usernameGenerator = moduleFixture.get<UsernameGeneratorService>(UsernameGeneratorService);
    await app.init();

    // Clean up any existing test data
    await prisma.user.deleteMany({
      where: {
        email: {
          contains: 'test-user-settings',
        },
      },
    });
  });

  beforeEach(async () => {
    // Create a test user and get auth token
    const testUser = {
      email: 'test-user-settings@example.com',
      password: 'testpassword123',
    };

    const registerResponse = await request(app.getHttpServer())
      .post('/auth/register')
      .send(testUser)
      .expect(201);

    // The register endpoint returns the user object directly
    userId = registerResponse.body.id;
    
    // Now login to get the access token
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send(testUser)
      .expect(201);
    
    authToken = loginResponse.body.access_token;
  });

  afterEach(async () => {
    // Clean up test user
    await prisma.user.deleteMany({
      where: {
        email: {
          contains: 'test-user-settings',
        },
      },
    });
  });

  afterAll(async () => {
    await prisma.$disconnect();
    await app.close();
  });

  describe('/users/me (GET)', () => {
    it('should return user profile', async () => {
      const response = await request(app.getHttpServer())
        .get('/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body).toMatchObject({
        id: expect.any(Number),
        email: 'test-user-settings@example.com',
        username: expect.any(String),
        profilePicture: null,
        createdAt: expect.any(String),
        updatedAt: expect.any(String),
      });

      // Username should be auto-generated and follow the pattern
      expect(response.body.username).toMatch(/^[A-Z][a-z]+[A-Z][a-zA-Z]+_\d+$/);
    });

    it('should require authentication', async () => {
      await request(app.getHttpServer())
        .get('/users/me')
        .expect(401);
    });

    it('should handle invalid token', async () => {
      await request(app.getHttpServer())
        .get('/users/me')
        .set('Authorization', 'Bearer invalid-token')
        .expect(401);
    });
  });

  describe('/users/me (PATCH)', () => {
    it('should update user profile with new username', async () => {
      const updateData = {
        username: 'newtestusername',
      };

      const response = await request(app.getHttpServer())
        .patch('/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body).toMatchObject({
        id: userId,
        username: 'newtestusername',
        email: 'test-user-settings@example.com',
      });

      // Verify in database
      const updatedUser = await prisma.user.findUnique({
        where: { id: userId },
      });
      expect(updatedUser!.username).toBe('newtestusername');
    });

    it('should update user profile with profile picture', async () => {
      const updateData = {
        profilePicture: 'https://example.com/avatar.jpg',
      };

      const response = await request(app.getHttpServer())
        .patch('/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body).toMatchObject({
        id: userId,
        profilePicture: 'https://example.com/avatar.jpg',
        email: 'test-user-settings@example.com',
      });
    });

    it('should update both username and profile picture', async () => {
      const updateData = {
        username: 'completeupdate',
        profilePicture: 'https://example.com/new-avatar.jpg',
      };

      const response = await request(app.getHttpServer())
        .patch('/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body).toMatchObject({
        id: userId,
        username: 'completeupdate',
        profilePicture: 'https://example.com/new-avatar.jpg',
      });
    });

    it('should reject invalid username formats', async () => {
      const invalidUsernames = [
        '12invalid', // starts with number
        'a', // too short
        'a'.repeat(31), // too long
        'invalid@user', // invalid characters
        'invalid space', // contains space
      ];

      for (const invalidUsername of invalidUsernames) {
        await request(app.getHttpServer())
          .patch('/users/me')
          .set('Authorization', `Bearer ${authToken}`)
          .send({ username: invalidUsername })
          .expect(400);
      }
    });

    it('should reject taken username', async () => {
      // Create another user with a specific username
      const anotherUser = await prisma.user.create({
        data: {
          email: 'test-user-settings-other@example.com',
          password: await bcrypt.hash('password123', 10),
          username: 'takenusername',
        },
      });

      await request(app.getHttpServer())
        .patch('/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ username: 'takenusername' })
        .expect(409);

      // Clean up
      await prisma.user.delete({
        where: { id: anotherUser.id },
      });
    });

    it('should accept valid username formats', async () => {
      const validUsernames = [
        'abc', // minimum length
        'ValidUsername123',
        'user_name',
        'user-name',
        'a'.repeat(30), // maximum length
      ];

      for (const validUsername of validUsernames) {
        await request(app.getHttpServer())
          .patch('/users/me')
          .set('Authorization', `Bearer ${authToken}`)
          .send({ username: validUsername })
          .expect(200);
      }
    });

    it('should require authentication', async () => {
      await request(app.getHttpServer())
        .patch('/users/me')
        .send({ username: 'newusername' })
        .expect(401);
    });

    it('should handle empty update data', async () => {
      const response = await request(app.getHttpServer())
        .patch('/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .send({})
        .expect(200);

      // Should return current user data unchanged
      expect(response.body.email).toBe('test-user-settings@example.com');
    });
  });

  describe('/users/me/password (PATCH)', () => {
    it('should change password successfully', async () => {
      const passwordData = {
        currentPassword: 'testpassword123',
        newPassword: 'newtestpassword456',
      };

      const response = await request(app.getHttpServer())
        .patch('/users/me/password')
        .set('Authorization', `Bearer ${authToken}`)
        .send(passwordData)
        .expect(200);

      expect(response.body).toEqual({
        message: 'Password changed successfully',
      });

      // Verify password was actually changed by trying to login with new password
      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'test-user-settings@example.com',
          password: 'newtestpassword456',
        })
        .expect(201);

      expect(loginResponse.body.access_token).toBeDefined();
    });

    it('should reject incorrect current password', async () => {
      const passwordData = {
        currentPassword: 'wrongpassword',
        newPassword: 'newtestpassword456',
      };

      await request(app.getHttpServer())
        .patch('/users/me/password')
        .set('Authorization', `Bearer ${authToken}`)
        .send(passwordData)
        .expect(401);
    });

    it('should validate new password format', async () => {
      const invalidPasswords = [
        'short', // too short
        '', // empty
        '12345', // too short
      ];

      for (const invalidPassword of invalidPasswords) {
        await request(app.getHttpServer())
          .patch('/users/me/password')
          .set('Authorization', `Bearer ${authToken}`)
          .send({
            currentPassword: 'testpassword123',
            newPassword: invalidPassword,
          })
          .expect(400);
      }
    });

    it('should require both current and new password', async () => {
      // Missing currentPassword
      await request(app.getHttpServer())
        .patch('/users/me/password')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          newPassword: 'newtestpassword456',
        })
        .expect(400);

      // Missing newPassword
      await request(app.getHttpServer())
        .patch('/users/me/password')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          currentPassword: 'testpassword123',
        })
        .expect(400);
    });

    it('should require authentication', async () => {
      await request(app.getHttpServer())
        .patch('/users/me/password')
        .send({
          currentPassword: 'testpassword123',
          newPassword: 'newtestpassword456',
        })
        .expect(401);
    });

    it('should handle minimum password length validation', async () => {
      const passwordData = {
        currentPassword: 'testpassword123',
        newPassword: 'validnewpassword',
      };

      await request(app.getHttpServer())
        .patch('/users/me/password')
        .set('Authorization', `Bearer ${authToken}`)
        .send(passwordData)
        .expect(200);
    });
  });

  describe('Username Generation Integration', () => {
    it('should generate unique usernames for new users', async () => {
      const usernames = new Set();

      // Create multiple users and check username uniqueness
      for (let i = 0; i < 5; i++) {
        const testUser = {
          email: `test-user-settings-${i}@example.com`,
          password: 'testpassword123',
        };

        const registerResponse = await request(app.getHttpServer())
          .post('/auth/register')
          .send(testUser)
          .expect(201);

        const username = registerResponse.body.username;
        expect(username).toMatch(/^[A-Z][a-z]+[A-Z][a-zA-Z]+_\d+$/);
        expect(usernames.has(username)).toBe(false);
        usernames.add(username);
      }
    });

    it('should handle username collision gracefully', async () => {
      const username = await usernameGenerator.generateUniqueUsername();
      expect(username).toMatch(/^[A-Z][a-z]+[A-Z][a-zA-Z]+_\d+$/);
      expect(username.length).toBeGreaterThanOrEqual(3);
      expect(username.length).toBeLessThanOrEqual(30);
    });
  });

  describe('Profile Data Consistency', () => {
    it('should maintain data consistency across operations', async () => {
      // Get initial profile
      const initialProfile = await request(app.getHttpServer())
        .get('/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      // Update username
      await request(app.getHttpServer())
        .patch('/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ username: 'consistencytest' })
        .expect(200);

      // Update profile picture
      await request(app.getHttpServer())
        .patch('/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ profilePicture: 'https://example.com/consistent.jpg' })
        .expect(200);

      // Change password
      await request(app.getHttpServer())
        .patch('/users/me/password')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          currentPassword: 'testpassword123',
          newPassword: 'newconsistentpassword',
        })
        .expect(200);

      // Verify final state
      const finalProfile = await request(app.getHttpServer())
        .get('/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(finalProfile.body).toMatchObject({
        id: initialProfile.body.id,
        email: initialProfile.body.email,
        username: 'consistencytest',
        profilePicture: 'https://example.com/consistent.jpg',
      });

      // Verify login with new password still works
      await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: 'test-user-settings@example.com',
          password: 'newconsistentpassword',
        })
        .expect(201);
    });
  });
});