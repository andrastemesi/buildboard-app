import { Test, TestingModule } from '@nestjs/testing';
import { PlatesService } from './plates.service';
import { PrismaService } from '../prisma/prisma.service';
import { DeepMockProxy, mockDeep } from 'jest-mock-extended';

describe('PlatesService', () => {
  let service: PlatesService;
  let prisma: DeepMockProxy<PrismaService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PlatesService,
        {
          provide: PrismaService,
          useValue: mockDeep<PrismaService>(),
        },
      ],
    }).compile();

    service = module.get<PlatesService>(PlatesService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should search and return plates using raw SQL', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Test Plate',
          brand: 'Test-Make',
        },
      ];
      prisma.$queryRaw.mockResolvedValue(mockPlates);

      const result = await service.findAll({ search: 'Test' });
      expect(result).toEqual(mockPlates);
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });

    it('should handle limit parameter', async () => {
      prisma.$queryRaw.mockResolvedValue([]);
      await service.findAll({ search: 'Alu', limit: 3 });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });

    it('should trim search parameter', async () => {
      prisma.$queryRaw.mockResolvedValue([]);
      await service.findAll({ search: '  Alu  ' });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });
  });

  describe('findByName', () => {
    it('should find plate by exact name (case insensitive)', async () => {
      const mockPlate = { 
        id: 1, 
        name: 'Alu Plate', 
        brand: 'KBDfans',
        tags: ['Aluminum', '60%'],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.plate.findFirst.mockResolvedValue(mockPlate);

      const result = await service.findByName('alu plate');
      expect(result).toBe(1);
      expect(prisma.plate.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'alu plate', mode: 'insensitive' }
        }
      });
    });

    it('should return null when plate not found', async () => {
      prisma.plate.findFirst.mockResolvedValue(null);

      const result = await service.findByName('NonExistent');
      expect(result).toBeNull();
    });

    it('should return null for empty name', async () => {
      const result = await service.findByName('');
      expect(result).toBeNull();
      expect(prisma.plate.findFirst).not.toHaveBeenCalled();
    });

    it('should trim whitespace from name', async () => {
      const mockPlate = { 
        id: 1, 
        name: 'Alu Plate', 
        brand: 'KBDfans',
        tags: ['Aluminum', '60%'],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.plate.findFirst.mockResolvedValue(mockPlate);

      const result = await service.findByName('  Alu Plate  ');
      expect(result).toBe(1);
      expect(prisma.plate.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'Alu Plate', mode: 'insensitive' }
        }
      });
    });
  });

  describe('getTags', () => {
    it('should return tags from plate tags array', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Plate 1',
          brand: 'Test Brand',
          tags: ['Aluminum', '60%', 'Gasket Mount'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Plate 2',
          brand: 'Test Brand',
          tags: ['Brass', '65%', 'Top Mount'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        'Aluminum', '60%', 'Gasket Mount', 'Brass', '65%', 'Top Mount'
      ]));
      expect(prisma.plate.findMany).toHaveBeenCalledWith({
        where: { id: { in: [1, 2] } },
        select: { tags: true }
      });
    });

    it('should remove duplicate tags', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Plate 1',
          brand: 'Test Brand',
          tags: ['Aluminum', '60%', 'Gasket Mount'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Plate 2',
          brand: 'Test Brand',
          tags: ['Aluminum', '65%', 'Gasket Mount'], // Some duplicates
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.getTags([1, 2]);

      // Should only have unique tags
      expect(result).toEqual(expect.arrayContaining([
        'Aluminum', '60%', 'Gasket Mount', '65%'
      ]));
      expect(result.length).toBe(4); // Should have exactly 4 unique tags
    });

    it('should handle plates with empty tags arrays', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Plate 1',
          brand: 'Test Brand',
          tags: ['Carbon Fiber', '75%'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Plate 2',
          brand: 'Test Brand',
          tags: [], // Empty tags array
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.getTags([1, 2]);

      // Should only include tags from non-empty arrays
      expect(result).toEqual(expect.arrayContaining(['Carbon Fiber', '75%']));
      expect(result.length).toBe(2);
    });

    it('should handle empty plate IDs array', async () => {
      prisma.plate.findMany.mockResolvedValue([]);

      const result = await service.getTags([]);

      expect(result).toEqual([]);
      expect(prisma.plate.findMany).toHaveBeenCalledWith({
        where: { id: { in: [] } },
        select: { tags: true }
      });
    });

    it('should handle plates not found', async () => {
      prisma.plate.findMany.mockResolvedValue([]);

      const result = await service.getTags([999, 1000]);

      expect(result).toEqual([]);
    });

    it('should handle single plate ID', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Plate 1',
          brand: 'Test Brand',
          tags: ['Polycarbonate', 'TKL / Tenkeyless / 80%', 'Bottom Mount'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.getTags([1]);

      expect(result).toEqual(expect.arrayContaining(['Polycarbonate', 'TKL / Tenkeyless / 80%', 'Bottom Mount']));
      expect(result.length).toBe(3);
    });

    it('should handle database errors gracefully', async () => {
      prisma.plate.findMany.mockRejectedValue(new Error('Database error'));

      await expect(service.getTags([1])).rejects.toThrow('Database error');
    });

    it('should handle various plate materials and layouts', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Plate 1',
          brand: 'Test Brand',
          tags: ['Aluminum', '60%'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Plate 2',
          brand: 'Test Brand',
          tags: ['Brass', '65%', 'Bottom Mount'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 3,
          name: 'Plate 3',
          brand: 'Test Brand',
          tags: ['Carbon Fiber', '75%', 'Top Mount'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 4,
          name: 'Plate 4',
          brand: 'Test Brand',
          tags: ['FR4', 'TKL / Tenkeyless / 80%', 'Gasket Mount'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.getTags([1, 2, 3, 4]);

      expect(result).toEqual(expect.arrayContaining([
        'Aluminum', 'Brass', 'Carbon Fiber', 'FR4',
        '60%', '65%', '75%', 'TKL / Tenkeyless / 80%',
        'Bottom Mount', 'Top Mount', 'Gasket Mount'
      ]));
    });
  });
});
