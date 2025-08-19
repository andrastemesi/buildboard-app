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
        name: 'Tofu60 Plate', 
        brand: 'KBDfans',
        formFactor: '60%',
        mountingStyle: 'Universal',
        materialsAvailable: '["Aluminum"]',
        layoutSupport: '["ANSI"]',
        stabilizerType: 'Screw-in',
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.plate.findFirst.mockResolvedValue(mockPlate);

      const result = await service.findByName('tofu60 plate');
      expect(result).toBe(1);
      expect(prisma.plate.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'tofu60 plate', mode: 'insensitive' }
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
        name: 'Tofu60 Plate', 
        brand: 'KBDfans',
        formFactor: '60%',
        mountingStyle: 'Universal',
        materialsAvailable: '["Aluminum"]',
        layoutSupport: '["ANSI"]',
        stabilizerType: 'Screw-in',
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.plate.findFirst.mockResolvedValue(mockPlate);

      const result = await service.findByName('  Tofu60 Plate  ');
      expect(result).toBe(1);
      expect(prisma.plate.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'Tofu60 Plate', mode: 'insensitive' }
        }
      });
    });
  });

  describe('getTags', () => {
    it('should return tags from plate properties', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Plate 1',
          brand: 'Test Brand',
          formFactor: '60%',
          mountingStyle: 'Universal',
          materialsAvailable: '["Aluminum", "Brass"]',
          layoutSupport: '["ANSI"]',
          stabilizerType: 'Screw-in',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Plate 2',
          brand: 'Test Brand',
          formFactor: '65%',
          mountingStyle: 'Gasket',
          materialsAvailable: '["Carbon Fiber", "PC"]',
          layoutSupport: '["ANSI"]',
          stabilizerType: 'Clip-in',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        '60%', 'Universal', 'Aluminum', 'Brass',
        '65%', 'Gasket', 'Carbon Fiber', 'PC'
      ]));
      expect(prisma.plate.findMany).toHaveBeenCalledWith({
        where: { id: { in: [1, 2] } },
        select: { 
          formFactor: true, 
          mountingStyle: true, 
          materialsAvailable: true,
          stabilizerType: true 
        }
      });
    });

    it('should handle JSON parsing of materials correctly', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Plate 1',
          brand: 'Test Brand',
          formFactor: '60%',
          mountingStyle: 'Universal',
          materialsAvailable: '["Aluminum", "Brass", "Polycarbonate"]',
          layoutSupport: '["ANSI"]',
          stabilizerType: 'Screw-in',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.getTags([1]);

      expect(result).toContain('Aluminum');
      expect(result).toContain('Brass');
      expect(result).toContain('Polycarbonate');
    });

    it('should handle invalid JSON by treating as single material', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Plate 1',
          brand: 'Test Brand',
          formFactor: '60%',
          mountingStyle: 'Universal',
          materialsAvailable: 'Invalid JSON String',
          layoutSupport: '["ANSI"]',
          stabilizerType: 'Screw-in',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.getTags([1]);

      expect(result).toContain('Invalid JSON String');
      expect(result).toContain('60%');
      expect(result).toContain('Universal');
    });

    it('should remove duplicate tags', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Plate 1',
          brand: 'Test Brand',
          formFactor: '60%', // Duplicate
          mountingStyle: 'Universal', // Duplicate
          materialsAvailable: '["Aluminum"]',
          layoutSupport: '["ANSI"]',
          stabilizerType: 'Screw-in',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Plate 2',
          brand: 'Test Brand',
          formFactor: '60%', // Duplicate
          mountingStyle: 'Universal', // Duplicate
          materialsAvailable: '["Aluminum"]', // Will create 'Aluminum' tag again
          layoutSupport: '["ANSI"]',
          stabilizerType: 'Screw-in',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.getTags([1, 2]);

      // Should only have unique tags
      expect(result).toEqual(expect.arrayContaining([
        '60%', 'Universal', 'Aluminum'
      ]));
      expect(result.length).toBe(3); // Should have exactly 3 unique tags
    });

    it('should handle null/undefined properties', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Plate 1',
          brand: 'Test Brand',
          formFactor: '60%',
          mountingStyle: null,
          materialsAvailable: null,
          layoutSupport: '["ANSI"]',
          stabilizerType: 'Screw-in',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Plate 2',
          brand: 'Test Brand',
          formFactor: null,
          mountingStyle: 'Gasket',
          materialsAvailable: '["Brass"]',
          layoutSupport: '["ISO"]',
          stabilizerType: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.getTags([1, 2]);

      // Should only include non-null/undefined values
      expect(result).toEqual(expect.arrayContaining([
        '60%', 'Gasket', 'Brass'
      ]));
      expect(result.length).toBe(3);
    });

    it('should handle empty materials array', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Plate 1',
          brand: 'Test Brand',
          formFactor: '60%',
          mountingStyle: 'Universal',
          materialsAvailable: '[]', // Empty array
          layoutSupport: '["ANSI"]',
          stabilizerType: 'Screw-in',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.getTags([1]);

      expect(result).toEqual(expect.arrayContaining([
        '60%', 'Universal'
      ]));
      // Should not contain any material tags
      expect(result.length).toBe(2);
    });

    it('should handle empty plate IDs array', async () => {
      prisma.plate.findMany.mockResolvedValue([]);

      const result = await service.getTags([]);

      expect(result).toEqual([]);
      expect(prisma.plate.findMany).toHaveBeenCalledWith({
        where: { id: { in: [] } },
        select: { 
          formFactor: true, 
          mountingStyle: true, 
          materialsAvailable: true,
          stabilizerType: true 
        }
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
          formFactor: '75%',
          mountingStyle: 'Top-mount',
          materialsAvailable: '["Titanium", "Steel"]',
          layoutSupport: '["ANSI"]',
          stabilizerType: 'Plate-mount',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.getTags([1]);

      expect(result).toEqual(expect.arrayContaining([
        '75%', 'Top-mount', 'Titanium', 'Steel'
      ]));
      expect(result.length).toBe(4);
    });

    it('should handle database errors gracefully', async () => {
      prisma.plate.findMany.mockRejectedValue(new Error('Database error'));

      await expect(service.getTags([1])).rejects.toThrow('Database error');
    });

    it('should handle complex materials array with mixed types', async () => {
      const mockPlates = [
        {
          id: 1,
          name: 'Plate 1',
          brand: 'Test Brand',
          formFactor: '60%',
          mountingStyle: 'Universal',
          materialsAvailable: '["Aluminum", "Polycarbonate", "Carbon Fiber", "FR4"]',
          layoutSupport: '["ANSI"]',
          stabilizerType: 'Screw-in',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Plate 2',
          brand: 'Test Brand',
          formFactor: '65%',
          mountingStyle: 'Gasket',
          materialsAvailable: '["Brass", "Aluminum"]', // Aluminum is duplicate
          layoutSupport: '["ANSI"]',
          stabilizerType: 'Clip-in',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.plate.findMany.mockResolvedValue(mockPlates);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        '60%', 'Universal', 'Aluminum', 'Polycarbonate', 'Carbon Fiber', 'FR4',
        '65%', 'Gasket', 'Brass'
      ]));
      // Should only contain Aluminum once despite appearing in both plates
      const aluminumCount = result.filter(tag => tag === 'Aluminum').length;
      expect(aluminumCount).toBe(1);
    });
  });
});
