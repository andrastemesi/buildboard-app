import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';
import { Build, User } from '@prisma/client';
import { TestDatabaseUtils, TestDataGenerator } from './test-utils';

describe('Builds E2E', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let dbUtils: TestDatabaseUtils;
  let accessToken: string;
  let user: User;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();

    prisma = app.get<PrismaService>(PrismaService);
    dbUtils = new TestDatabaseUtils(prisma);

    // Create a unique test user for this entire test suite
    const testUserData = TestDataGenerator.createUniqueTestUser({ 
      email: `builds-suite-${Date.now()}@example.com` 
    });
    
    const registerResponse = await request(app.getHttpServer())
      .post('/auth/register')
      .send(testUserData)
      .expect(201);
      
    user = registerResponse.body;

    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send(testUserData)
      .expect(201);

    accessToken = loginResponse.body.access_token;
  });

  beforeEach(async () => {
    // Only clean build-related data, preserve users
    await prisma.userReport.deleteMany({});
    await prisma.report.deleteMany({});
    await prisma.vote.deleteMany({});
    await prisma.build.deleteMany({});
  });

  afterAll(async () => {
    await dbUtils.cleanUserData();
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
            userId: user.id,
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
            voteCount: 0,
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

    it('should return 400 when user has reached 30 builds limit', async () => {
      
      // Create exactly 30 builds for the user
      const builds = Array.from({ length: 30 }, (_, i) => ({
        name: `Build ${i + 1}`,
        description: `Test build number ${i + 1}`,
        userId: user.id,
      }));
      
      // Insert builds directly into database for faster test execution
      await prisma.build.createMany({
        data: builds,
      });

      // Try to create the 31st build
      return request(app.getHttpServer())
        .post('/builds')
        .set('Authorization', `Bearer ${accessToken}`)
        .send({ name: 'Build 31', description: 'This should fail' })
        .expect(400)
        .then(res => {
          expect(res.body.message).toContain('maximum limit of 30 builds');
        });
    });
  });

  describe('/builds (GET)', () => {
    it('should return all builds for the authenticated user', async () => {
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
    it('should return all builds from all users with vote information', async () => {

      // Create a build for the main test user
      const mainBuild = await prisma.build.create({
          data: {
              name: 'Main User Build',
              description: 'A build for the gallery test',
              userId: user.id,
          }
      });

      // Create another user and a build for them
      const otherUser = await prisma.user.create({
        data: { 
          email: 'gallery-user@example.com', 
          password: 'password',
          username: 'galleryuser123'
        }
      });
      const otherBuild = await prisma.build.create({
          data: { name: 'Other User Build', userId: otherUser.id }
      });

      // Add some votes
      await prisma.vote.create({
        data: { userId: user.id, buildId: otherBuild.id }
      });
      await prisma.build.update({
        where: { id: otherBuild.id },
        data: { voteCount: { increment: 1 } }
      });
      
      await prisma.vote.create({
        data: { userId: otherUser.id, buildId: mainBuild.id }
      });
      await prisma.build.update({
        where: { id: mainBuild.id },
        data: { voteCount: { increment: 1 } }
      });

      return request(app.getHttpServer())
        .get('/builds/gallery')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .then(res => {
          expect(res.body).toHaveProperty('builds');
          expect(Array.isArray(res.body.builds)).toBe(true);
          expect(res.body.builds.length).toBe(2);
          
          // Check that both builds have vote information
          res.body.builds.forEach(build => {
            expect(build).toHaveProperty('voteCount');
            expect(build).toHaveProperty('isVotedByUser');
            expect(build).toHaveProperty('user');
            expect(build.user).toHaveProperty('username');
          });

          // Find the other user's build that we voted on
          const votedBuild = res.body.builds.find(b => b.name === 'Other User Build');
          expect(votedBuild.voteCount).toBe(1);
          expect(votedBuild.isVotedByUser).toBe(true);

          // Find our own build
          const ownBuild = res.body.builds.find(b => b.name === 'Main User Build');
          expect(ownBuild.voteCount).toBe(1);
          expect(ownBuild.isVotedByUser).toBe(false); // We didn't vote on our own build
        });
    });

    it('should return builds with vote counts for unauthenticated users', async () => {

      const build = await prisma.build.create({
          data: {
              name: 'Public Build',
              userId: user.id,
          }
      });

      return request(app.getHttpServer())
        .get('/builds/gallery')
        .expect(200)
        .then(res => {
          expect(res.body).toHaveProperty('builds');
          expect(Array.isArray(res.body.builds)).toBe(true);
          expect(res.body.builds.length).toBe(1);
          expect(res.body.builds[0]).toHaveProperty('voteCount', 0);
          expect(res.body.builds[0]).toHaveProperty('isVotedByUser', false);
        });
    });

    it('should correctly identify user votes after login', async () => {

      // Create another user and their build
      const otherUser = await prisma.user.create({
        data: { 
          email: 'vote-persistence-test@example.com', 
          password: 'password',
          username: 'votepersister123'
        }
      });
      const build = await prisma.build.create({
        data: { name: 'Build for Vote Persistence Test', userId: otherUser.id }
      });

      // User votes on the build
      await request(app.getHttpServer())
        .post(`/builds/${build.id}/vote`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(201);

      // Check gallery shows the vote correctly
      return request(app.getHttpServer())
        .get('/builds/gallery')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .then(res => {
          expect(res.body).toHaveProperty('builds');
          expect(Array.isArray(res.body.builds)).toBe(true);
          const votedBuild = res.body.builds.find(b => b.id === build.id);
          expect(votedBuild).toBeDefined();
          expect(votedBuild.voteCount).toBe(1);
          expect(votedBuild.isVotedByUser).toBe(true);
        });
    });

    describe('sorting functionality', () => {
      beforeEach(async () => {
        // Clean up before each sorting test
        await prisma.vote.deleteMany({});
        await prisma.build.deleteMany({});
      });

      it('should sort gallery builds by newest (default)', async () => {
  
        // Create builds with different creation times
        const build1 = await prisma.build.create({
          data: { name: 'Oldest Build', userId: user.id }
        });
        
        // Wait a bit to ensure different timestamps
        await new Promise(resolve => setTimeout(resolve, 10));
        
        const build2 = await prisma.build.create({
          data: { name: 'Newest Build', userId: user.id }
        });

        return request(app.getHttpServer())
          .get('/builds/gallery?sort=newest')
          .expect(200)
          .then(res => {
            expect(res.body).toHaveProperty('builds');
            expect(res.body.builds.length).toBe(2);
            // Newest should be first
            expect(res.body.builds[0].name).toBe('Newest Build');
            expect(res.body.builds[1].name).toBe('Oldest Build');
          });
      });

      it('should sort gallery builds by vote count (top)', async () => {
  
        // Create another user for voting
        const voter = await prisma.user.create({
          data: { 
            email: 'voter-sorting@example.com', 
            password: 'password',
            username: 'votersorting123'
          }
        });

        // Create builds with different vote counts
        const lowVoteBuild = await prisma.build.create({
          data: { name: 'Low Vote Build', userId: user.id, voteCount: 1 }
        });
        
        const highVoteBuild = await prisma.build.create({
          data: { name: 'High Vote Build', userId: user.id, voteCount: 5 }
        });

        const noVoteBuild = await prisma.build.create({
          data: { name: 'No Vote Build', userId: user.id, voteCount: 0 }
        });

        return request(app.getHttpServer())
          .get('/builds/gallery?sort=top')
          .expect(200)
          .then(res => {
            expect(res.body).toHaveProperty('builds');
            expect(res.body.builds.length).toBe(3);
            // Should be sorted by vote count descending
            expect(res.body.builds[0].name).toBe('High Vote Build');
            expect(res.body.builds[0].voteCount).toBe(5);
            expect(res.body.builds[1].name).toBe('Low Vote Build');
            expect(res.body.builds[1].voteCount).toBe(1);
            expect(res.body.builds[2].name).toBe('No Vote Build');
            expect(res.body.builds[2].voteCount).toBe(0);
          });
      });

      it('should sort gallery builds by trending (recent builds with votes)', async () => {
  
        // Create another user for voting
        const voter = await prisma.user.create({
          data: { 
            email: 'voter-trending@example.com', 
            password: 'password',
            username: 'votertrending123'
          }
        });

        // Create an old build (should not appear in trending)
        const oldDate = new Date();
        oldDate.setDate(oldDate.getDate() - 5); // 5 days ago
        const oldBuild = await prisma.build.create({
          data: { 
            name: 'Old Build', 
            userId: user.id, 
            voteCount: 10,
            createdAt: oldDate
          }
        });

        // Create recent builds (should appear in trending)
        const recentHighVote = await prisma.build.create({
          data: { name: 'Recent High Vote', userId: user.id, voteCount: 3 }
        });
        
        const recentLowVote = await prisma.build.create({
          data: { name: 'Recent Low Vote', userId: user.id, voteCount: 1 }
        });

        return request(app.getHttpServer())
          .get('/builds/gallery?sort=trending')
          .expect(200)
          .then(res => {
            expect(res.body).toHaveProperty('builds');
            // Should only show recent builds (within 3 days)
            expect(res.body.builds.length).toBe(2);
            
            // Should be sorted by vote count descending among recent builds
            expect(res.body.builds[0].name).toBe('Recent High Vote');
            expect(res.body.builds[0].voteCount).toBe(3);
            expect(res.body.builds[1].name).toBe('Recent Low Vote');
            expect(res.body.builds[1].voteCount).toBe(1);
            
            // Old build should not be included
            const oldBuildInResults = res.body.builds.find(b => b.name === 'Old Build');
            expect(oldBuildInResults).toBeUndefined();
          });
      });

      it('should handle cursor pagination for trending sort', async () => {
  
        // Create multiple recent builds
        const builds: Build[] = [];
        for (let i = 0; i < 5; i++) {
          const build = await prisma.build.create({
            data: { 
              name: `Trending Build ${i}`, 
              userId: user.id, 
              voteCount: 5 - i // Descending vote counts
            }
          });
          builds.push(build);
        }

        // Get first page with limit
        const firstPage = await request(app.getHttpServer())
          .get('/builds/gallery?sort=trending&limit=3')
          .expect(200);

        expect(firstPage.body.builds.length).toBe(3);
        expect(firstPage.body.pagination.hasNextPage).toBe(true);
        expect(firstPage.body.pagination.cursor).toBeDefined();
        
        // Use cursor to get next page
        const cursor = firstPage.body.pagination.cursor;
        const secondPage = await request(app.getHttpServer())
          .get(`/builds/gallery?sort=trending&limit=3&cursor=${cursor}`)
          .expect(200);

        expect(secondPage.body.builds.length).toBe(2); // Remaining builds
        expect(secondPage.body.pagination.hasNextPage).toBe(false);
      });

      it('should handle cursor pagination for top sort', async () => {
  
        // Create builds with different vote counts
        const builds: Build[] = [];
        for (let i = 0; i < 4; i++) {
          const build = await prisma.build.create({
            data: { 
              name: `Top Build ${i}`, 
              userId: user.id, 
              voteCount: 10 - i // Descending vote counts
            }
          });
          builds.push(build);
        }

        // Get first page
        const firstPage = await request(app.getHttpServer())
          .get('/builds/gallery?sort=top&limit=2')
          .expect(200);

        expect(firstPage.body.builds.length).toBe(2);
        expect(firstPage.body.pagination.cursor).toMatch(/^\d+:\d+$/); // voteCount:id format
        
        // Get second page using cursor
        const cursor = firstPage.body.pagination.cursor;
        const secondPage = await request(app.getHttpServer())
          .get(`/builds/gallery?sort=top&limit=2&cursor=${cursor}`)
          .expect(200);

        expect(secondPage.body.builds.length).toBe(2);
      });

      it('should handle cursor pagination for newest sort', async () => {
  
        // Create multiple builds
        const builds: Build[] = [];
        for (let i = 0; i < 4; i++) {
          const build = await prisma.build.create({
            data: { name: `Newest Build ${i}`, userId: user.id }
          });
          builds.push(build);
          // Small delay to ensure different timestamps
          await new Promise(resolve => setTimeout(resolve, 10));
        }

        // Get first page
        const firstPage = await request(app.getHttpServer())
          .get('/builds/gallery?sort=newest&limit=2')
          .expect(200);

        expect(firstPage.body.builds.length).toBe(2);
        expect(firstPage.body.pagination.cursor).toMatch(/^\d+$/); // Simple id format
        
        // Get second page using cursor
        const cursor = firstPage.body.pagination.cursor;
        const secondPage = await request(app.getHttpServer())
          .get(`/builds/gallery?sort=newest&limit=2&cursor=${cursor}`)
          .expect(200);

        expect(secondPage.body.builds.length).toBe(2);
      });

      it('should default to newest sort when invalid sort parameter is provided', async () => {
  
        const build = await prisma.build.create({
          data: { name: 'Test Build', userId: user.id }
        });

        return request(app.getHttpServer())
          .get('/builds/gallery?sort=invalid')
          .expect(200)
          .then(res => {
            expect(res.body).toHaveProperty('builds');
            expect(res.body.builds.length).toBe(1);
          });
      });
    });
  });

  describe('/builds/:id (GET)', () => {
    it('should return a single build by its ID', async () => {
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
            data: { 
              email: 'other@user.com', 
              password: 'password',
              username: 'otheruser123'
            }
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

    it('should delete a build with votes (cascade delete)', async () => {
  
        // Create a build
        const build = await prisma.build.create({
            data: { name: 'Build with Votes to Delete', description: 'Will be deleted', userId: user.id }
        });

        // Create another user who will vote on this build
        const otherUser = await prisma.user.create({
            data: { 
              email: 'voter-for-deletion@example.com', 
              password: 'password',
              username: 'voterfordeletion123'
            }
        });

        // Add a vote to the build
        await prisma.vote.create({
            data: { userId: otherUser.id, buildId: build.id }
        });

        // Verify the vote exists
        const votesBefore = await prisma.vote.count({
            where: { buildId: build.id }
        });
        expect(votesBefore).toBe(1);

        // Delete the build
        await request(app.getHttpServer())
            .delete(`/builds/${build.id}`)
            .set('Authorization', `Bearer ${accessToken}`)
            .expect(200);

        // Verify the build is gone
        const buildAfter = await prisma.build.findUnique({
            where: { id: build.id }
        });
        expect(buildAfter).toBeNull();

        // Verify the votes are also gone (cascade delete)
        const votesAfter = await prisma.vote.count({
            where: { buildId: build.id }
        });
        expect(votesAfter).toBe(0);
    });
  });

  describe('/builds/:id/vote (POST)', () => {
    it('should add a vote to a build', async () => {
      
      // Create another user and their build to vote on
      const otherUser = await prisma.user.create({
        data: { 
          email: 'vote-test@example.com', 
          password: 'password',
          username: 'voteuser123'
        }
      });
      const build = await prisma.build.create({
        data: { name: 'Build to Vote On', userId: otherUser.id }
      });

      return request(app.getHttpServer())
        .post(`/builds/${build.id}/vote`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(201)
        .then(res => {
          expect(res.body).toEqual({
            voted: true,
            message: 'Vote added'
          });
        });
    });

    it('should remove a vote from a build', async () => {
      
      // Create another user and their build
      const otherUser = await prisma.user.create({
        data: { 
          email: 'vote-remove-test@example.com', 
          password: 'password',
          username: 'voteremover123'
        }
      });
      const build = await prisma.build.create({
        data: { name: 'Build with Vote', userId: otherUser.id }
      });

      // Add a vote first
      await prisma.vote.create({
        data: { userId: user.id, buildId: build.id }
      });

      return request(app.getHttpServer())
        .post(`/builds/${build.id}/vote`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(201)
        .then(res => {
          expect(res.body).toEqual({
            voted: false,
            message: 'Vote removed'
          });
        });
    });

    it('should return 404 when voting on non-existent build', () => {
      return request(app.getHttpServer())
        .post('/builds/999999/vote')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(404);
    });

    it('should return 401 when not authenticated', async () => {
      
      const build = await prisma.build.create({
        data: { name: 'Build for Auth Test', userId: user.id }
      });

      return request(app.getHttpServer())
        .post(`/builds/${build.id}/vote`)
        .expect(401);
    });

    it('should prevent duplicate votes (unique constraint)', async () => {
      
      // Create another user and their build
      const otherUser = await prisma.user.create({
        data: { 
          email: 'duplicate-vote-test@example.com', 
          password: 'password',
          username: 'duplicatevoter123'
        }
      });
      const build = await prisma.build.create({
        data: { name: 'Build for Duplicate Test', userId: otherUser.id }
      });

      // First vote - should add a vote
      await request(app.getHttpServer())
        .post(`/builds/${build.id}/vote`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(201);

      // Verify one vote exists in the database
      let voteCount = await prisma.vote.count({
        where: { userId: user.id, buildId: build.id }
      });
      expect(voteCount).toBe(1);

      // Second vote on same build - should remove the vote (toggle behavior)
      await request(app.getHttpServer())
        .post(`/builds/${build.id}/vote`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(201);

      // Verify vote was removed
      voteCount = await prisma.vote.count({
        where: { userId: user.id, buildId: build.id }
      });
      expect(voteCount).toBe(0); // Should be 0 because the vote was removed by the toggle
    });

    it('should prevent a user from voting on their own build', async () => {

      const build = await prisma.build.create({
        data: { name: 'Own Build to Vote On', userId: user.id },
      });

      return request(app.getHttpServer())
        .post(`/builds/${build.id}/vote`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(400)
        .then(res => {
          expect(res.body.message).toContain('You cannot vote on your own build');
        });
    });
  });

  describe('/builds/:id/report (POST)', () => {
    it('should add a report to a build', async () => {
      
      // Create another user and their build to report
      const otherUser = await prisma.user.create({
        data: { 
          email: 'report-test@example.com', 
          password: 'password',
          username: 'reportuser123'
        }
      });
      const build = await prisma.build.create({
        data: { name: 'Build to Report', userId: otherUser.id }
      });

      return request(app.getHttpServer())
        .post(`/builds/${build.id}/report`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(201)
        .then(res => {
          expect(res.body).toEqual({
            reported: true,
            message: 'Build reported successfully'
          });
        });
    });

    it('should remove a report from a build', async () => {
      
      // Create another user and their build
      const otherUser = await prisma.user.create({
        data: { 
          email: 'report-remove-test@example.com', 
          password: 'password',
          username: 'reportremover123'
        }
      });
      const build = await prisma.build.create({
        data: { name: 'Build with Report', userId: otherUser.id }
      });

      // Add a report first
      await prisma.report.create({
        data: { userId: user.id, buildId: build.id }
      });

      return request(app.getHttpServer())
        .post(`/builds/${build.id}/report`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(201)
        .then(res => {
          expect(res.body).toEqual({
            reported: false,
            message: 'Report removed successfully'
          });
        });
    });

    it('should return 404 when reporting on non-existent build', () => {
      return request(app.getHttpServer())
        .post('/builds/999999/report')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(404);
    });

    it('should return 401 when not authenticated', async () => {
      
      const build = await prisma.build.create({
        data: { name: 'Build for Auth Test', userId: user.id }
      });

      return request(app.getHttpServer())
        .post(`/builds/${build.id}/report`)
        .expect(401);
    });

    it('should prevent a user from reporting their own build', async () => {
      
      const build = await prisma.build.create({
        data: { name: 'Own Build', userId: user.id }
      });

      return request(app.getHttpServer())
        .post(`/builds/${build.id}/report`)
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(400)
        .then(res => {
          expect(res.body.message).toContain('You cannot report your own build');
        });
    });
  });

});
