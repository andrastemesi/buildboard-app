import { Test, TestingModule } from '@nestjs/testing';
import { UsernameGeneratorService } from './username-generator.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrismaService = {
  user: {
    findUnique: jest.fn(),
  },
};

describe('UsernameGeneratorService', () => {
  let service: UsernameGeneratorService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsernameGeneratorService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<UsernameGeneratorService>(UsernameGeneratorService);
    prisma = module.get<PrismaService>(PrismaService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('generateUniqueUsername', () => {
    it('should generate a username with correct format', async () => {
      // Mock to return null for all checks (username is available)
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      const username = await service.generateUniqueUsername();

      expect(username).toMatch(/^[A-Z][a-z]+[A-Z][a-zA-Z]+_\d+$/);
      expect(username.length).toBeGreaterThanOrEqual(3);
      expect(username.length).toBeLessThanOrEqual(30);
    });

    it('should generate unique usernames on multiple calls', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      const username1 = await service.generateUniqueUsername();
      const username2 = await service.generateUniqueUsername();
      const username3 = await service.generateUniqueUsername();

      expect(username1).not.toBe(username2);
      expect(username2).not.toBe(username3);
      expect(username1).not.toBe(username3);
    });

    it('should retry when username is already taken', async () => {
      // First call returns existing user (taken), second call returns null (available)
      mockPrismaService.user.findUnique
        .mockResolvedValueOnce({ id: 1, username: 'taken' })
        .mockResolvedValueOnce(null);

      const username = await service.generateUniqueUsername();

      expect(username).toBeDefined();
      expect(prisma.user.findUnique).toHaveBeenCalledTimes(2);
    });

    it('should handle multiple collisions and eventually find unique username', async () => {
      // Multiple collisions before finding available username
      mockPrismaService.user.findUnique
        .mockResolvedValueOnce({ id: 1, username: 'taken1' })
        .mockResolvedValueOnce({ id: 2, username: 'taken2' })
        .mockResolvedValueOnce({ id: 3, username: 'taken3' })
        .mockResolvedValueOnce(null);

      const username = await service.generateUniqueUsername();

      expect(username).toBeDefined();
      expect(prisma.user.findUnique).toHaveBeenCalledTimes(4);
    });

    it('should generate usernames with valid format constraints', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      // Generate multiple usernames to test format consistency
      const usernames = await Promise.all([
        service.generateUniqueUsername(),
        service.generateUniqueUsername(),
        service.generateUniqueUsername(),
        service.generateUniqueUsername(),
        service.generateUniqueUsername(),
      ]);

      usernames.forEach(username => {
        // Should start with a letter
        expect(username[0]).toMatch(/[A-Z]/);
        // Should contain letters, numbers, and underscore
        expect(username).toMatch(/^[A-Za-z0-9_]+$/);
        // Should not be too short or too long
        expect(username.length).toBeGreaterThanOrEqual(3);
        expect(username.length).toBeLessThanOrEqual(30);
      });
    });
  });

  describe('isUsernameAvailable', () => {
    it('should return true when username is available', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      const result = await service.isUsernameAvailable('availableusername');

      expect(result).toBe(true);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { username: 'availableusername' },
      });
    });

    it('should return false when username is taken', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue({
        id: 1,
        username: 'takenusername',
        email: 'user@example.com',
      });

      const result = await service.isUsernameAvailable('takenusername');

      expect(result).toBe(false);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { username: 'takenusername' },
      });
    });

    it('should handle case sensitivity correctly', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      await service.isUsernameAvailable('TestUser');

      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { username: 'TestUser' },
      });
    });

    it('should handle usernames with special characters', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      const result = await service.isUsernameAvailable('user_name-123');

      expect(result).toBe(true);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { username: 'user_name-123' },
      });
    });

    it('should handle empty username', async () => {
      const result = await service.isUsernameAvailable('');

      expect(result).toBe(false); // Empty username should be invalid
      expect(prisma.user.findUnique).not.toHaveBeenCalled();
    });

    it('should handle database errors gracefully', async () => {
      const dbError = new Error('Database connection failed');
      mockPrismaService.user.findUnique.mockRejectedValue(dbError);

      await expect(service.isUsernameAvailable('testuser')).rejects.toThrow('Database connection failed');
    });
  });

  describe('username validation patterns', () => {
    it('should generate usernames that pass validation regex', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      const username = await service.generateUniqueUsername();
      
      // Test against the frontend validation regex
      const validationRegex = /^[a-zA-Z](?:[a-zA-Z0-9_-]{1,28}[a-zA-Z0-9])$/;
      expect(username).toMatch(validationRegex);
    });

    it('should generate usernames with appropriate length distribution', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      const usernames = await Promise.all(
        Array.from({ length: 20 }, () => service.generateUniqueUsername())
      );

      usernames.forEach(username => {
        expect(username.length).toBeGreaterThanOrEqual(3);
        expect(username.length).toBeLessThanOrEqual(30);
      });

      // Should have some variety in lengths
      const lengths = usernames.map(u => u.length);
      const uniqueLengths = new Set(lengths);
      expect(uniqueLengths.size).toBeGreaterThan(1);
    });
  });

  describe('edge cases and error handling', () => {
    it('should handle prisma service being unavailable', async () => {
      const prismaError = new Error('Prisma service unavailable');
      mockPrismaService.user.findUnique.mockRejectedValue(prismaError);

      await expect(service.generateUniqueUsername()).rejects.toThrow('Prisma service unavailable');
    });

    it('should handle very long collision chains gracefully', async () => {
      // Simulate 100 collisions before success
      const mockCalls = Array(100).fill({ id: 1, username: 'taken' });
      mockCalls.push(null); // Finally available

      mockPrismaService.user.findUnique.mockImplementation(() => {
        const call = mockCalls.shift();
        return Promise.resolve(call);
      });

      const username = await service.generateUniqueUsername();

      expect(username).toBeDefined();
      expect(username.length).toBeGreaterThanOrEqual(3);
    });
  });
});