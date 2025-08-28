import { Test, TestingModule } from '@nestjs/testing';
import { KeycapsService } from './keycaps.service';
import { PrismaService } from '../prisma/prisma.service';
import { DeepMockProxy, mockDeep } from 'jest-mock-extended';

describe('KeycapsService', () => {
  let service: KeycapsService;
  let prisma: DeepMockProxy<PrismaService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        KeycapsService,
        {
          provide: PrismaService,
          useValue: mockDeep<PrismaService>(),
        },
      ],
    }).compile();

    service = module.get<KeycapsService>(KeycapsService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should search and return keycaps using raw SQL', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Test Keycap',
          brand: 'Test-Make',
        },
      ];
      prisma.$queryRaw.mockResolvedValue(mockKeycaps);

      const result = await service.findAll({ search: 'Test' });
      expect(result).toEqual(mockKeycaps);
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });

    it('should handle limit parameter', async () => {
      prisma.$queryRaw.mockResolvedValue([]);
      await service.findAll({ search: 'GMK', limit: 3 });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });

    it('should trim search parameter', async () => {
      prisma.$queryRaw.mockResolvedValue([]);
      await service.findAll({ search: '  GMK  ' });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });
  });

  describe('findByName', () => {
    it('should find keycap by exact name (case insensitive)', async () => {
      const mockKeycap = { 
        id: 1, 
        name: 'GMK Red Samurai', 
        brand: 'GMK',
        tags: ['Cherry Profile', 'ABS', 'Doubleshot'],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.keycaps.findFirst.mockResolvedValue(mockKeycap);

      const result = await service.findByName('gmk red samurai');
      expect(result).toBe(1);
      expect(prisma.keycaps.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'gmk red samurai', mode: 'insensitive' }
        }
      });
    });

    it('should return null when keycap not found', async () => {
      prisma.keycaps.findFirst.mockResolvedValue(null);

      const result = await service.findByName('NonExistent');
      expect(result).toBeNull();
    });

    it('should return null for empty name', async () => {
      const result = await service.findByName('');
      expect(result).toBeNull();
      expect(prisma.keycaps.findFirst).not.toHaveBeenCalled();
    });

    it('should trim whitespace from name', async () => {
      const mockKeycap = { 
        id: 1, 
        name: 'GMK Red Samurai', 
        brand: 'GMK',
        tags: ['Cherry Profile', 'ABS', 'Doubleshot'],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.keycaps.findFirst.mockResolvedValue(mockKeycap);

      const result = await service.findByName('  GMK Red Samurai  ');
      expect(result).toBe(1);
      expect(prisma.keycaps.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'GMK Red Samurai', mode: 'insensitive' }
        }
      });
    });
  });

  describe('getTags', () => {
    it('should return tags from keycaps tags array', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Keycaps 1',
          brand: 'Test Brand',
          tags: ['Cherry Profile', 'ABS', 'Doubleshot', 'Shine-through'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Keycaps 2',
          brand: 'Test Brand',
          tags: ['OEM Profile', 'PBT', 'Dye-sublimated'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        'Cherry Profile', 'ABS', 'Doubleshot', 'Shine-through',
        'OEM Profile', 'PBT', 'Dye-sublimated'
      ]));
      expect(prisma.keycaps.findMany).toHaveBeenCalledWith({
        where: { id: { in: [1, 2] } },
        select: { tags: true }
      });
    });

    it('should remove duplicate tags', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Keycaps 1',
          brand: 'Test Brand',
          tags: ['Cherry Profile', 'ABS', 'Doubleshot', 'Shine-through'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Keycaps 2',
          brand: 'Test Brand',
          tags: ['Cherry Profile', 'ABS', 'Doubleshot', 'Artisan'], // Some duplicates
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1, 2]);

      // Should only have unique tags
      expect(result).toEqual(expect.arrayContaining([
        'Cherry Profile', 'ABS', 'Doubleshot', 'Shine-through', 'Artisan'
      ]));
      expect(result.length).toBe(5); // Should have exactly 5 unique tags
    });

    it('should handle keycaps with empty tags arrays', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Keycaps 1',
          brand: 'Test Brand',
          tags: ['Cherry Profile', 'PBT'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Keycaps 2',
          brand: 'Test Brand',
          tags: [], // Empty tags array
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1, 2]);

      // Should only include tags from non-empty arrays
      expect(result).toEqual(expect.arrayContaining(['Cherry Profile', 'PBT']));
      expect(result.length).toBe(2);
    });

    it('should handle empty keycaps IDs array', async () => {
      prisma.keycaps.findMany.mockResolvedValue([]);

      const result = await service.getTags([]);

      expect(result).toEqual([]);
      expect(prisma.keycaps.findMany).toHaveBeenCalledWith({
        where: { id: { in: [] } },
        select: { tags: true }
      });
    });

    it('should handle keycaps not found', async () => {
      prisma.keycaps.findMany.mockResolvedValue([]);

      const result = await service.getTags([999, 1000]);

      expect(result).toEqual([]);
    });

    it('should handle single keycaps ID', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Keycaps 1',
          brand: 'Test Brand',
          tags: ['SA Profile', 'PBT', 'Dye-sublimated', 'Blanks'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1]);

      expect(result).toEqual(expect.arrayContaining(['SA Profile', 'PBT', 'Dye-sublimated', 'Blanks']));
      expect(result.length).toBe(4);
    });

    it('should handle database errors gracefully', async () => {
      prisma.keycaps.findMany.mockRejectedValue(new Error('Database error'));

      await expect(service.getTags([1])).rejects.toThrow('Database error');
    });

    it('should handle various keycap types', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Keycaps 1',
          brand: 'Test Brand',
          tags: ['Cherry Profile', 'ABS', 'Doubleshot'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Keycaps 2',
          brand: 'Test Brand',
          tags: ['OEM Profile', 'PBT', 'Dye-sublimated', 'Shine-through'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 3,
          name: 'Keycaps 3',
          brand: 'Test Brand',
          tags: ['SA Profile', 'PBT', 'Artisan'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 4,
          name: 'Keycaps 4',
          brand: 'Test Brand',
          tags: ['XDA Profile', 'PBT', 'Blanks'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1, 2, 3, 4]);

      expect(result).toEqual(expect.arrayContaining([
        'Cherry Profile', 'OEM Profile', 'SA Profile', 'XDA Profile',
        'ABS', 'PBT', 'Doubleshot', 'Dye-sublimated', 'Shine-through', 'Artisan', 'Blanks'
      ]));
    });
  });
});
