import { Test, TestingModule } from '@nestjs/testing';
import { StabilizersService } from './stabilizers.service';
import { PrismaService } from '../prisma/prisma.service';
import { DeepMockProxy, mockDeep } from 'jest-mock-extended';

describe('StabilizersService', () => {
  let service: StabilizersService;
  let prisma: DeepMockProxy<PrismaService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StabilizersService,
        {
          provide: PrismaService,
          useValue: mockDeep<PrismaService>(),
        },
      ],
    }).compile();

    service = module.get<StabilizersService>(StabilizersService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should search and return stabilizers using raw SQL', async () => {
      const mockStabilizers = [
        {
          id: 1,
          name: 'Test Stabilizer',
          brand: 'Test-Make',
        },
      ];
      prisma.$queryRaw.mockResolvedValue(mockStabilizers);

      const result = await service.findAll({ search: 'Test' });
      expect(result).toEqual(mockStabilizers);
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });

    it('should handle limit parameter', async () => {
      prisma.$queryRaw.mockResolvedValue([]);
      await service.findAll({ search: 'Durock', limit: 3 });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });

    it('should trim search parameter', async () => {
      prisma.$queryRaw.mockResolvedValue([]);
      await service.findAll({ search: '  Durock  ' });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });
  });

  describe('findByName', () => {
    it('should find stabilizer by exact name (case insensitive)', async () => {
      const mockStabilizer = { 
        id: 1, 
        name: 'Durock V2', 
        brand: 'Durock',
        mountingStyle: 'Screw-in',
        layoutSize: 'Universal',
        material: 'Polycarbonate',
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.stabilizers.findFirst.mockResolvedValue(mockStabilizer);

      const result = await service.findByName('durock v2');
      expect(result).toBe(1);
      expect(prisma.stabilizers.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'durock v2', mode: 'insensitive' }
        }
      });
    });

    it('should return null when stabilizer not found', async () => {
      prisma.stabilizers.findFirst.mockResolvedValue(null);

      const result = await service.findByName('NonExistent');
      expect(result).toBeNull();
    });

    it('should return null for empty name', async () => {
      const result = await service.findByName('');
      expect(result).toBeNull();
      expect(prisma.stabilizers.findFirst).not.toHaveBeenCalled();
    });

    it('should trim whitespace from name', async () => {
      const mockStabilizer = { 
        id: 1, 
        name: 'Durock V2', 
        brand: 'Durock',
        mountingStyle: 'Screw-in',
        layoutSize: 'Universal',
        material: 'Polycarbonate',
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.stabilizers.findFirst.mockResolvedValue(mockStabilizer);

      const result = await service.findByName('  Durock V2  ');
      expect(result).toBe(1);
      expect(prisma.stabilizers.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'Durock V2', mode: 'insensitive' }
        }
      });
    });
  });

  describe('getTags', () => {
    it('should return tags from stabilizer properties', async () => {
      const mockStabilizers = [
        {
          id: 1,
          name: 'Stabilizer 1',
          brand: 'Test Brand',
          mountingStyle: 'Screw-in',
          layoutSize: '60%',
          material: 'Polycarbonate',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Stabilizer 2',
          brand: 'Test Brand',
          mountingStyle: 'Clip-in',
          layoutSize: '65%',
          material: 'Nylon',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.stabilizers.findMany.mockResolvedValue(mockStabilizers);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        'Screw-in', '60%', 'Polycarbonate',
        'Clip-in', '65%', 'Nylon'
      ]));
      expect(prisma.stabilizers.findMany).toHaveBeenCalledWith({
        where: { id: { in: [1, 2] } },
        select: { 
          mountingStyle: true, 
          layoutSize: true, 
          material: true 
        }
      });
    });

    it('should exclude Universal layout size', async () => {
      const mockStabilizers = [
        {
          id: 1,
          name: 'Stabilizer 1',
          brand: 'Test Brand',
          mountingStyle: 'Screw-in',
          layoutSize: 'Universal',
          material: 'Polycarbonate',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Stabilizer 2',
          brand: 'Test Brand',
          mountingStyle: 'Clip-in',
          layoutSize: '60%',
          material: 'Nylon',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.stabilizers.findMany.mockResolvedValue(mockStabilizers);

      const result = await service.getTags([1, 2]);

      expect(result).not.toContain('Universal');
      expect(result).toContain('60%');
      expect(result).toContain('Screw-in');
      expect(result).toContain('Clip-in');
      expect(result).toContain('Polycarbonate');
      expect(result).toContain('Nylon');
    });

    it('should remove duplicate tags', async () => {
      const mockStabilizers = [
        {
          id: 1,
          name: 'Stabilizer 1',
          brand: 'Test Brand',
          mountingStyle: 'Screw-in', // Duplicate
          layoutSize: '60%', // Duplicate
          material: 'Polycarbonate', // Duplicate
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Stabilizer 2',
          brand: 'Test Brand',
          mountingStyle: 'Screw-in', // Duplicate
          layoutSize: '60%', // Duplicate
          material: 'Polycarbonate', // Duplicate
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.stabilizers.findMany.mockResolvedValue(mockStabilizers);

      const result = await service.getTags([1, 2]);

      // Should only have unique tags
      expect(result).toEqual(expect.arrayContaining(['Screw-in', '60%', 'Polycarbonate']));
      expect(result.length).toBe(3); // Should have exactly 3 unique tags
    });

    it('should handle null/undefined properties', async () => {
      const mockStabilizers = [
        {
          id: 1,
          name: 'Stabilizer 1',
          brand: 'Test Brand',
          mountingStyle: 'Screw-in',
          layoutSize: null,
          material: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Stabilizer 2',
          brand: 'Test Brand',
          mountingStyle: null,
          layoutSize: '65%',
          material: 'Nylon',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.stabilizers.findMany.mockResolvedValue(mockStabilizers);

      const result = await service.getTags([1, 2]);

      // Should only include non-null/undefined values
      expect(result).toEqual(expect.arrayContaining(['Screw-in', '65%', 'Nylon']));
      expect(result.length).toBe(3);
    });

    it('should handle empty stabilizer IDs array', async () => {
      prisma.stabilizers.findMany.mockResolvedValue([]);

      const result = await service.getTags([]);

      expect(result).toEqual([]);
      expect(prisma.stabilizers.findMany).toHaveBeenCalledWith({
        where: { id: { in: [] } },
        select: { 
          mountingStyle: true, 
          layoutSize: true, 
          material: true 
        }
      });
    });

    it('should handle stabilizers not found', async () => {
      prisma.stabilizers.findMany.mockResolvedValue([]);

      const result = await service.getTags([999, 1000]);

      expect(result).toEqual([]);
    });

    it('should handle single stabilizer ID', async () => {
      const mockStabilizers = [
        {
          id: 1,
          name: 'Stabilizer 1',
          brand: 'Test Brand',
          mountingStyle: 'Plate-mount',
          layoutSize: 'TKL',
          material: 'ABS',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.stabilizers.findMany.mockResolvedValue(mockStabilizers);

      const result = await service.getTags([1]);

      expect(result).toEqual(expect.arrayContaining(['Plate-mount', 'TKL', 'ABS']));
      expect(result.length).toBe(3);
    });

    it('should handle database errors gracefully', async () => {
      prisma.stabilizers.findMany.mockRejectedValue(new Error('Database error'));

      await expect(service.getTags([1])).rejects.toThrow('Database error');
    });

    it('should handle mixed Universal and specific layout sizes', async () => {
      const mockStabilizers = [
        {
          id: 1,
          name: 'Stabilizer 1',
          brand: 'Test Brand',
          mountingStyle: 'Screw-in',
          layoutSize: 'Universal', // Should be excluded
          material: 'Polycarbonate',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Stabilizer 2',
          brand: 'Test Brand',
          mountingStyle: 'Clip-in',
          layoutSize: '75%', // Should be included
          material: 'Nylon',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 3,
          name: 'Stabilizer 3',
          brand: 'Test Brand',
          mountingStyle: 'PCB-mount',
          layoutSize: 'Full-size', // Should be included
          material: 'POM',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.stabilizers.findMany.mockResolvedValue(mockStabilizers);

      const result = await service.getTags([1, 2, 3]);

      expect(result).not.toContain('Universal');
      expect(result).toContain('75%');
      expect(result).toContain('Full-size');
      expect(result).toContain('Screw-in');
      expect(result).toContain('Clip-in');
      expect(result).toContain('PCB-mount');
      expect(result).toContain('Polycarbonate');
      expect(result).toContain('Nylon');
      expect(result).toContain('POM');
    });
  });
});
