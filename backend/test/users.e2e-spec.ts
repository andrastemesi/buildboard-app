import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';
import { UsernameGeneratorService } from '../src/utils/username-generator.service';
import * as bcrypt from 'bcrypt';
import { TestDatabaseUtils, TestDataGenerator } from './test-utils';

describe('Users Settings (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let usernameGenerator: UsernameGeneratorService;
  let dbUtils: TestDatabaseUtils;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    prisma = moduleFixture.get<PrismaService>(PrismaService);
    usernameGenerator = moduleFixture.get<UsernameGeneratorService>(UsernameGeneratorService);
    dbUtils = new TestDatabaseUtils(prisma);
    await app.init();
  });

  beforeEach(async () => {
    // Clean all test users before each test to ensure no conflicts
    await dbUtils.cleanUserData();
  });

  afterAll(async () => {
    await dbUtils.cleanUserData();
    await prisma.$disconnect();
    await app.close();
  });

  describe('/users/me (GET)', () => {
    it('should return user profile', async () => {
      const testUser = TestDataGenerator.createUniqueTestUser({
        email: `test-users-suite-get-${Date.now()}@example.com`
      });
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(testUser)
        .expect(201);
      const authToken = loginResponse.body.access_token;

      const response = await request(app.getHttpServer())
        .get('/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body).toMatchObject({
        id: expect.any(Number),
        email: testUser.email,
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
      const testUser = TestDataGenerator.createUniqueTestUser({
        email: `test-users-suite-patch-${Date.now()}@example.com`
      });
      const registerResponse = await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);
      const userId = registerResponse.body.id;

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(testUser)
        .expect(201);
      const authToken = loginResponse.body.access_token;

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
        email: testUser.email,
      });

      // Verify in database
      const updatedUser = await prisma.user.findUnique({
        where: { id: userId },
      });
      expect(updatedUser!.username).toBe('newtestusername');
    });

    it('should update user profile with profile picture', async () => {
      const testUser = {
        email: 'test-user-settings-patch-picture@example.com',
        password: 'testpassword123',
      };
      const registerResponse = await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);
      const userId = registerResponse.body.id;

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(testUser)
        .expect(201);
      const authToken = loginResponse.body.access_token;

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
        email: testUser.email,
      });
    });

    it('should update both username and profile picture', async () => {
      const testUser = {
        email: 'test-user-settings-patch-both@example.com',
        password: 'testpassword123',
      };
      const registerResponse = await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);
      const userId = registerResponse.body.id;

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(testUser)
        .expect(201);
      const authToken = loginResponse.body.access_token;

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
      const testUser = {
        email: 'test-user-settings-patch-invalid-username@example.com',
        password: 'testpassword123',
      };
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(testUser)
        .expect(201);
      const authToken = loginResponse.body.access_token;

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
      const testUser = {
        email: 'test-user-settings-patch-taken-username@example.com',
        password: 'testpassword123',
      };
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(testUser)
        .expect(201);
      const authToken = loginResponse.body.access_token;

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
      const validUsernamePatterns = [
        'abc', // minimum length
        'ValidUser123',
        'user_name',
        'user-name',
        'a'.repeat(15), // maximum length (15 chars)
      ];

      for (let i = 0; i < validUsernamePatterns.length; i++) {
        const pattern = validUsernamePatterns[i];
        const timestamp = Date.now();
        // Make each username unique while staying under 15 char limit
        const suffix = `${i}${timestamp % 100}`;
        const maxBaseLength = 15 - suffix.length;
        const uniqueUsername = pattern.length > maxBaseLength
          ? pattern.slice(0, maxBaseLength) + suffix
          : pattern + suffix;

        // Ensure it's exactly 15 chars or less
        const finalUsername = uniqueUsername.slice(0, 15);

        const testUser = TestDataGenerator.createUniqueTestUser({
          email: `test-users-suite-valid-${i}-${timestamp}@example.com`
        });
        
        await request(app.getHttpServer())
          .post('/auth/register')
          .send(testUser)
          .expect(201);

        const loginResponse = await request(app.getHttpServer())
          .post('/auth/login')
          .send(testUser)
          .expect(201);
        const authToken = loginResponse.body.access_token;

        const response = await request(app.getHttpServer())
          .patch('/users/me')
          .set('Authorization', `Bearer ${authToken}`)
          .send({ username: finalUsername });
          
        if (response.status !== 200) {
          console.log(`Failed to set username "${finalUsername}" (length: ${finalUsername.length}): ${response.status} ${response.text}`);
        }
        expect(response.status).toBe(200);
      }
    });

    it('should require authentication', async () => {
      await request(app.getHttpServer())
        .patch('/users/me')
        .send({ username: 'newusername' })
        .expect(401);
    });

    it('should handle empty update data', async () => {
      const testUser = {
        email: 'test-user-settings-patch-empty@example.com',
        password: 'testpassword123',
      };
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(testUser)
        .expect(201);
      const authToken = loginResponse.body.access_token;

      const response = await request(app.getHttpServer())
        .patch('/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .send({})
        .expect(200);

      // Should return current user data unchanged
      expect(response.body.email).toBe(testUser.email);
    });
  });

  describe('/users/me/password (PATCH)', () => {
    it('should change password successfully', async () => {
      const testUser = {
        email: 'test-user-settings-password-success@example.com',
        password: 'testpassword123',
      };
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(testUser)
        .expect(201);
      const authToken = loginResponse.body.access_token;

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
      const newLoginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: testUser.email,
          password: 'newtestpassword456',
        })
        .expect(201);

      expect(newLoginResponse.body.access_token).toBeDefined();
    });

    it('should reject incorrect current password', async () => {
      const testUser = {
        email: 'test-user-settings-password-incorrect@example.com',
        password: 'testpassword123',
      };
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(testUser)
        .expect(201);
      const authToken = loginResponse.body.access_token;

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
      const testUser = {
        email: 'test-user-settings-password-invalid@example.com',
        password: 'testpassword123',
      };
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(testUser)
        .expect(201);
      const authToken = loginResponse.body.access_token;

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
      const testUser = {
        email: 'test-user-settings-password-missing@example.com',
        password: 'testpassword123',
      };
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(testUser)
        .expect(201);
      const authToken = loginResponse.body.access_token;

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
      const testUser = {
        email: 'test-user-settings-password-min-length@example.com',
        password: 'testpassword123',
      };
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(testUser)
        .expect(201);
      const authToken = loginResponse.body.access_token;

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
          email: `test-user-settings-username-generation-${i}@example.com`,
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
      const testUser = {
        email: 'test-user-settings-consistency@example.com',
        password: 'testpassword123',
      };
      const registerResponse = await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);
      const initialProfile = registerResponse.body;

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(testUser)
        .expect(201);
      const authToken = loginResponse.body.access_token;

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
      const finalProfileResponse = await request(app.getHttpServer())
        .get('/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(finalProfileResponse.body).toMatchObject({
        id: initialProfile.id,
        email: initialProfile.email,
        username: 'consistencytest',
        profilePicture: 'https://example.com/consistent.jpg',
      });

      // Verify login with new password still works
      await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: testUser.email,
          password: 'newconsistentpassword',
        })
        .expect(201);
    });
  });

  describe('/users/:id/report (POST)', () => {
    let reportingUser: any;
    let reportingUserToken: string;
    let targetUser: any;

    beforeEach(async () => {
      // Create reporting user
      const reportingUserData = TestDataGenerator.createUniqueTestUser({
        email: `reporter-${Date.now()}@example.com`
      });
      reportingUser = await request(app.getHttpServer())
        .post('/auth/register')
        .send(reportingUserData)
        .expect(201);

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send(reportingUserData)
        .expect(201);
      reportingUserToken = loginResponse.body.access_token;

      // Create target user to report
      const targetUserData = TestDataGenerator.createUniqueTestUser({
        email: `target-${Date.now()}@example.com`
      });
      targetUser = await request(app.getHttpServer())
        .post('/auth/register')
        .send(targetUserData)
        .expect(201);
    });

    it('should successfully report another user', async () => {
      const response = await request(app.getHttpServer())
        .post(`/users/${targetUser.body.id}/report`)
        .set('Authorization', `Bearer ${reportingUserToken}`)
        .expect(201);

      expect(response.body).toEqual({
        reported: true,
        message: 'User reported successfully'
      });

      // Verify report was created in database
      const userReport = await prisma.userReport.findFirst({
        where: {
          userId: reportingUser.body.id,
          reportedUserId: targetUser.body.id,
        },
      });
      expect(userReport).toBeTruthy();
    });

    it('should prevent reporting the same user twice', async () => {
      // Create initial report
      await prisma.userReport.create({
        data: {
          userId: reportingUser.body.id,
          reportedUserId: targetUser.body.id,
        },
      });

      const response = await request(app.getHttpServer())
        .post(`/users/${targetUser.body.id}/report`)
        .set('Authorization', `Bearer ${reportingUserToken}`)
        .expect(400);

      expect(response.body.message).toContain('You have already reported this user');
    });

    it('should prevent users from reporting themselves', async () => {
      const response = await request(app.getHttpServer())
        .post(`/users/${reportingUser.body.id}/report`)
        .set('Authorization', `Bearer ${reportingUserToken}`)
        .expect(400);

      expect(response.body.message).toContain('You cannot report yourself');
    });

    it('should return 404 when reporting non-existent user', async () => {
      await request(app.getHttpServer())
        .post('/users/999999/report')
        .set('Authorization', `Bearer ${reportingUserToken}`)
        .expect(404);
    });

    it('should require authentication', async () => {
      await request(app.getHttpServer())
        .post(`/users/${targetUser.body.id}/report`)
        .expect(401);
    });

    it('should handle invalid user ID format', async () => {
      await request(app.getHttpServer())
        .post('/users/invalid-id/report')
        .set('Authorization', `Bearer ${reportingUserToken}`)
        .expect(400);
    });

    it('should filter builds from reported users in gallery', async () => {
      // Create builds for both users
      const reportingUserBuild = await prisma.build.create({
        data: {
          name: 'Reporting User Build',
          userId: reportingUser.body.id,
        },
      });

      const targetUserBuild = await prisma.build.create({
        data: {
          name: 'Target User Build',
          userId: targetUser.body.id,
        },
      });

      // Get gallery before reporting - should see both builds
      const galleryBeforeResponse = await request(app.getHttpServer())
        .get('/builds/gallery')
        .set('Authorization', `Bearer ${reportingUserToken}`)
        .expect(200);

      const buildIdsBefore = galleryBeforeResponse.body.builds.map((b: any) => b.id);
      expect(buildIdsBefore).toContain(reportingUserBuild.id);
      expect(buildIdsBefore).toContain(targetUserBuild.id);

      // Report the target user
      await request(app.getHttpServer())
        .post(`/users/${targetUser.body.id}/report`)
        .set('Authorization', `Bearer ${reportingUserToken}`)
        .expect(201);

      // Get gallery after reporting - should only see own build
      const galleryAfterResponse = await request(app.getHttpServer())
        .get('/builds/gallery')
        .set('Authorization', `Bearer ${reportingUserToken}`)
        .expect(200);

      const buildIdsAfter = galleryAfterResponse.body.builds.map((b: any) => b.id);
      expect(buildIdsAfter).toContain(reportingUserBuild.id);
      expect(buildIdsAfter).not.toContain(targetUserBuild.id);
    });
  });
});