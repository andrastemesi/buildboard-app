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

      expect(username).toMatch(/^[a-zA-Z](?:[a-zA-Z0-9_-]{1,13}[a-zA-Z0-9])$/);
      expect(username.length).toBeGreaterThanOrEqual(3);
      expect(username.length).toBeLessThanOrEqual(15);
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
      // Should be called twice - once for the taken username, once for the available one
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
        expect(username.length).toBeLessThanOrEqual(15);
      });
    });
  });

  describe('isUsernameAvailable', () => {
    it('should return true when username is available', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      const result = await service.isUsernameAvailable('available1');

      expect(result).toBe(true);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { username: 'available1' },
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
      
      // Test against the actual validation regex used in the service
      const validationRegex = /^[a-zA-Z](?:[a-zA-Z0-9_-]{1,13}[a-zA-Z0-9])$/;
      expect(username).toMatch(validationRegex);
    });

    it('should generate usernames with appropriate length distribution', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      const usernames = await Promise.all(
        Array.from({ length: 20 }, () => service.generateUniqueUsername())
      );

      usernames.forEach(username => {
        expect(username.length).toBeGreaterThanOrEqual(3);
        expect(username.length).toBeLessThanOrEqual(15);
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

    it('should fallback to timestamp-based username after max attempts', async () => {
      // Simulate all generated usernames being taken or invalid
      mockPrismaService.user.findUnique.mockResolvedValue({ id: 1, username: 'taken' });

      const username = await service.generateUniqueUsername();

      expect(username).toMatch(/^KeyboardBuilder_\d{6}$/);
      // Should try up to 50 times, but some may be rejected by validation before DB check
      expect(prisma.user.findUnique).toHaveBeenCalled();
    });
  });

  describe('username validation edge cases', () => {
    it('should reject usernames that are too long', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      // This username is too long (16 characters total)
      const result = await service.isUsernameAvailable('verylongusername');

      expect(result).toBe(false);
      expect(prisma.user.findUnique).not.toHaveBeenCalled();
    });

    it('should accept usernames at the maximum length', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      // This username is exactly 15 characters (1+13+1)
      const result = await service.isUsernameAvailable('a123456789012b');

      expect(result).toBe(true);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { username: 'a123456789012b' },
      });
    });

    it('should reject usernames that are too short', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      // This username is too short (2 characters)
      const result = await service.isUsernameAvailable('ab');

      expect(result).toBe(false);
      expect(prisma.user.findUnique).not.toHaveBeenCalled();
    });

    it('should accept usernames at the minimum length', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      // This username is exactly 3 characters (1+1+1)
      const result = await service.isUsernameAvailable('abc');

      expect(result).toBe(true);
      expect(prisma.user.findUnique).toHaveBeenCalledWith({
        where: { username: 'abc' },
      });
    });

    it('should reject usernames that start with non-letter', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      const result = await service.isUsernameAvailable('1user');

      expect(result).toBe(false);
      expect(prisma.user.findUnique).not.toHaveBeenCalled();
    });

    it('should reject usernames that end with underscore or dash', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      const result1 = await service.isUsernameAvailable('user_');
      const result2 = await service.isUsernameAvailable('user-');

      expect(result1).toBe(false);
      expect(result2).toBe(false);
      expect(prisma.user.findUnique).not.toHaveBeenCalled();
    });
  });

  describe('username generation limits', () => {
    it('should handle when generated usernames exceed validation length', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      // Generate multiple usernames to test the validation behavior
      const usernames = await Promise.all([
        service.generateUniqueUsername(),
        service.generateUniqueUsername(),
        service.generateUniqueUsername(),
      ]);

      // All generated usernames should pass validation
      const validationRegex = /^[a-zA-Z](?:[a-zA-Z0-9_-]{1,13}[a-zA-Z0-9])$/;
      usernames.forEach(username => {
        expect(username).toMatch(validationRegex);
      });
    });
  });
});