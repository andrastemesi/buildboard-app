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
        profile: 'Cherry',
        material: 'ABS',
        legendMethod: 'Double-shot',
        isBacklit: false,
        stemStyle: 'Cherry MX',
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
        profile: 'Cherry',
        material: 'ABS',
        legendMethod: 'Double-shot',
        isBacklit: false,
        stemStyle: 'Cherry MX',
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
    it('should return tags from keycaps properties', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Keycap 1',
          brand: 'Test Brand',
          profile: 'Cherry',
          material: 'ABS',
          legendMethod: 'Double-shot',
          isBacklit: true,
          stemStyle: 'Cherry MX',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Keycap 2',
          brand: 'Test Brand',
          profile: 'OEM',
          material: 'PBT',
          legendMethod: 'Dye-sublimated',
          isBacklit: false,
          stemStyle: 'Alps',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        'Cherry Profile', 'ABS', 'Double-shot', 'Shine-through',
        'OEM Profile', 'PBT', 'Dye-sublimated', 'Alps'
      ]));
      expect(prisma.keycaps.findMany).toHaveBeenCalledWith({
        where: { id: { in: [1, 2] } },
        select: { profile: true, material: true, legendMethod: true, isBacklit: true, stemStyle: true }
      });
    });

    it('should handle profile tags correctly', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Keycap 1',
          brand: 'Test Brand',
          profile: 'Cherry',
          material: 'ABS',
          legendMethod: 'Double-shot',
          isBacklit: false,
          stemStyle: 'Cherry MX',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Keycap 2',
          brand: 'Test Brand',
          profile: 'SA',
          material: 'ABS',
          legendMethod: 'Double-shot',
          isBacklit: false,
          stemStyle: 'Cherry MX',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        'Cherry Profile', 'SA Profile', 'ABS', 'Double-shot'
      ]));
    });

    it('should handle backlit keycaps correctly', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Keycap 1',
          brand: 'Test Brand',
          profile: 'Cherry',
          material: 'ABS',
          legendMethod: 'Double-shot',
          isBacklit: true, // Should add Shine-through tag
          stemStyle: 'Cherry MX',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Keycap 2',
          brand: 'Test Brand',
          profile: 'OEM',
          material: 'PBT',
          legendMethod: 'Laser-etched',
          isBacklit: false, // Should NOT add Shine-through tag
          stemStyle: 'Cherry MX',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1, 2]);

      expect(result).toContain('Shine-through');
      expect(result.filter(tag => tag === 'Shine-through').length).toBe(1);
    });

    it('should handle stem style correctly (exclude Cherry MX)', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Keycap 1',
          brand: 'Test Brand',
          profile: 'Cherry',
          material: 'ABS',
          legendMethod: 'Double-shot',
          isBacklit: false,
          stemStyle: 'Cherry MX',
          createdAt: new Date(),
          updatedAt: new Date(), // Should NOT be included as tag
        },
        {
          id: 2,
          name: 'Keycap 2',
          brand: 'Test Brand',
          profile: 'OEM',
          material: 'PBT',
          legendMethod: 'Laser-etched',
          isBacklit: false,
          stemStyle: 'Alps', // Should be included as tag
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1, 2]);

      expect(result).toContain('Alps');
      expect(result).not.toContain('Cherry MX');
    });

    it('should remove duplicate tags', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Keycap 1',
          brand: 'Test Brand',
          profile: 'Cherry', // Will create 'Cherry Profile'
          material: 'ABS', // Duplicate
          legendMethod: 'Double-shot', // Duplicate
          isBacklit: true, // Will create 'Shine-through'
          stemStyle: 'Alps',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Keycap 2',
          brand: 'Test Brand',
          profile: 'Cherry', // Will create 'Cherry Profile' again
          material: 'ABS', // Duplicate
          legendMethod: 'Double-shot', // Duplicate
          isBacklit: true, // Will create 'Shine-through' again
          stemStyle: 'Alps', // Duplicate
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1, 2]);

      // Should only have unique tags
      expect(result).toEqual(expect.arrayContaining([
        'Cherry Profile', 'ABS', 'Double-shot', 'Shine-through', 'Alps'
      ]));
      expect(result.length).toBe(5); // Should have exactly 5 unique tags
    });

    it('should handle null/undefined properties', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Keycap 1',
          brand: 'Test Brand',
          profile: 'Cherry',
          material: null,
          legendMethod: null,
          isBacklit: true,
          stemStyle: 'Alps',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Keycap 2',
          brand: 'Test Brand',
          profile: null,
          material: 'PBT',
          legendMethod: 'Laser-etched',
          isBacklit: false,
          stemStyle: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1, 2]);

      // Should only include non-null/undefined values
      expect(result).toEqual(expect.arrayContaining([
        'Cherry Profile', 'Shine-through', 'Alps', 'PBT', 'Laser-etched'
      ]));
      expect(result.length).toBe(5);
    });

    it('should handle empty keycaps IDs array', async () => {
      prisma.keycaps.findMany.mockResolvedValue([]);

      const result = await service.getTags([]);

      expect(result).toEqual([]);
      expect(prisma.keycaps.findMany).toHaveBeenCalledWith({
        where: { id: { in: [] } },
        select: { profile: true, material: true, legendMethod: true, isBacklit: true, stemStyle: true }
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
          name: 'Keycap 1',
          brand: 'Test Brand',
          profile: 'SA',
          material: 'PBT',
          legendMethod: 'Dye-sublimated',
          isBacklit: false,
          stemStyle: 'Topre',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1]);

      expect(result).toEqual(expect.arrayContaining(['SA Profile', 'PBT', 'Dye-sublimated', 'Topre']));
      expect(result.length).toBe(4);
    });

    it('should handle database errors gracefully', async () => {
      prisma.keycaps.findMany.mockRejectedValue(new Error('Database error'));

      await expect(service.getTags([1])).rejects.toThrow('Database error');
    });

    it('should handle various stem styles correctly', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Keycap 1',
          brand: 'Test Brand',
          profile: 'Cherry',
          material: 'ABS',
          legendMethod: 'Double-shot',
          isBacklit: false,
          stemStyle: 'Cherry MX',
          createdAt: new Date(),
          updatedAt: new Date(), // Should NOT be included
        },
        {
          id: 2,
          name: 'Keycap 2',
          brand: 'Test Brand',
          profile: 'Cherry',
          material: 'ABS',
          legendMethod: 'Double-shot',
          isBacklit: false,
          stemStyle: 'Alps', // Should be included
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 3,
          name: 'Keycap 3',
          brand: 'Test Brand',
          profile: 'Cherry',
          material: 'ABS',
          legendMethod: 'Double-shot',
          isBacklit: false,
          stemStyle: 'Topre', // Should be included
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 4,
          name: 'Keycap 4',
          brand: 'Test Brand',
          profile: 'Cherry',
          material: 'ABS',
          legendMethod: 'Double-shot',
          isBacklit: false,
          stemStyle: 'Choc', // Should be included
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1, 2, 3, 4]);

      expect(result).toContain('Alps');
      expect(result).toContain('Topre');
      expect(result).toContain('Choc');
      expect(result).not.toContain('Cherry MX');
    });

    it('should handle different legend methods', async () => {
      const mockKeycaps = [
        {
          id: 1,
          name: 'Keycap 1',
          brand: 'Test Brand',
          profile: 'Cherry',
          material: 'ABS',
          legendMethod: 'Double-shot',
          isBacklit: false,
          stemStyle: 'Cherry MX',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Keycap 2',
          brand: 'Test Brand',
          profile: 'Cherry',
          material: 'PBT',
          legendMethod: 'Dye-sublimated',
          isBacklit: false,
          stemStyle: 'Cherry MX',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 3,
          name: 'Keycap 3',
          brand: 'Test Brand',
          profile: 'Cherry',
          material: 'ABS',
          legendMethod: 'Laser-etched',
          isBacklit: false,
          stemStyle: 'Cherry MX',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 4,
          name: 'Keycap 4',
          brand: 'Test Brand',
          profile: 'Cherry',
          material: 'PBT',
          legendMethod: 'Pad-printed',
          isBacklit: false,
          stemStyle: 'Cherry MX',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.keycaps.findMany.mockResolvedValue(mockKeycaps);

      const result = await service.getTags([1, 2, 3, 4]);

      expect(result).toEqual(expect.arrayContaining([
        'Double-shot', 'Dye-sublimated', 'Laser-etched', 'Pad-printed'
      ]));
    });
  });
});
