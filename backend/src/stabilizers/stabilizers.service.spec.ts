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
      await service.findAll({ search: 'Cherry', limit: 3 });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });

    it('should trim search parameter', async () => {
      prisma.$queryRaw.mockResolvedValue([]);
      await service.findAll({ search: '  Cherry  ' });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });
  });

  describe('findByName', () => {
    it('should find stabilizer by exact name (case insensitive)', async () => {
      const mockStabilizer = { 
        id: 1, 
        name: 'Cherry Stabilizers', 
        brand: 'Cherry',
        tags: ['Screw-in', 'Polycarbonate'],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.stabilizers.findFirst.mockResolvedValue(mockStabilizer);

      const result = await service.findByName('cherry stabilizers');
      expect(result).toBe(1);
      expect(prisma.stabilizers.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'cherry stabilizers', mode: 'insensitive' }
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
        name: 'Cherry Stabilizers', 
        brand: 'Cherry',
        tags: ['Screw-in', 'Polycarbonate'],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.stabilizers.findFirst.mockResolvedValue(mockStabilizer);

      const result = await service.findByName('  Cherry Stabilizers  ');
      expect(result).toBe(1);
      expect(prisma.stabilizers.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'Cherry Stabilizers', mode: 'insensitive' }
        }
      });
    });
  });

  describe('getTags', () => {
    it('should return tags from stabilizer tags array', async () => {
      const mockStabilizers = [
        {
          id: 1,
          name: 'Stabilizer 1',
          brand: 'Test Brand',
          tags: ['Screw-in', 'Polycarbonate', '60%'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Stabilizer 2',
          brand: 'Test Brand',
          tags: ['Clip-in', 'Nylon', 'TKL / Tenkeyless / 80%'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.stabilizers.findMany.mockResolvedValue(mockStabilizers);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        'Screw-in', 'Polycarbonate', '60%', 'Clip-in', 'Nylon', 'TKL / Tenkeyless / 80%'
      ]));
      expect(prisma.stabilizers.findMany).toHaveBeenCalledWith({
        where: { id: { in: [1, 2] } },
        select: { tags: true }
      });
    });

    it('should remove duplicate tags', async () => {
      const mockStabilizers = [
        {
          id: 1,
          name: 'Stabilizer 1',
          brand: 'Test Brand',
          tags: ['Screw-in', 'Polycarbonate', '60%'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Stabilizer 2',
          brand: 'Test Brand',
          tags: ['Screw-in', 'POM', '60%'], // Some duplicates
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.stabilizers.findMany.mockResolvedValue(mockStabilizers);

      const result = await service.getTags([1, 2]);

      // Should only have unique tags
      expect(result).toEqual(expect.arrayContaining([
        'Screw-in', 'Polycarbonate', '60%', 'POM'
      ]));
      expect(result.length).toBe(4); // Should have exactly 4 unique tags
    });

    it('should handle stabilizers with empty tags arrays', async () => {
      const mockStabilizers = [
        {
          id: 1,
          name: 'Stabilizer 1',
          brand: 'Test Brand',
          tags: ['Plate Mount', 'Steel'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Stabilizer 2',
          brand: 'Test Brand',
          tags: [], // Empty tags array
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.stabilizers.findMany.mockResolvedValue(mockStabilizers);

      const result = await service.getTags([1, 2]);

      // Should only include tags from non-empty arrays
      expect(result).toEqual(expect.arrayContaining(['Plate Mount', 'Steel']));
      expect(result.length).toBe(2);
    });

    it('should handle empty stabilizer IDs array', async () => {
      prisma.stabilizers.findMany.mockResolvedValue([]);

      const result = await service.getTags([]);

      expect(result).toEqual([]);
      expect(prisma.stabilizers.findMany).toHaveBeenCalledWith({
        where: { id: { in: [] } },
        select: { tags: true }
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
          tags: ['Clip-in', 'Aluminum', 'Full-size / 100%'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.stabilizers.findMany.mockResolvedValue(mockStabilizers);

      const result = await service.getTags([1]);

      expect(result).toEqual(expect.arrayContaining(['Clip-in', 'Aluminum', 'Full-size / 100%']));
      expect(result.length).toBe(3);
    });

    it('should handle database errors gracefully', async () => {
      prisma.stabilizers.findMany.mockRejectedValue(new Error('Database error'));

      await expect(service.getTags([1])).rejects.toThrow('Database error');
    });

    it('should handle various stabilizer types and materials', async () => {
      const mockStabilizers = [
        {
          id: 1,
          name: 'Stabilizer 1',
          brand: 'Test Brand',
          tags: ['Screw-in', 'Polycarbonate'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Stabilizer 2',
          brand: 'Test Brand',
          tags: ['Clip-in', 'Nylon', '65%'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 3,
          name: 'Stabilizer 3',
          brand: 'Test Brand',
          tags: ['Plate Mount', 'POM', '75%'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 4,
          name: 'Stabilizer 4',
          brand: 'Test Brand',
          tags: ['Screw-in', 'Aluminum', 'TKL / Tenkeyless / 80%'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.stabilizers.findMany.mockResolvedValue(mockStabilizers);

      const result = await service.getTags([1, 2, 3, 4]);

      expect(result).toEqual(expect.arrayContaining([
        'Screw-in', 'Clip-in', 'Plate Mount',
        'Polycarbonate', 'Nylon', 'POM', 'Aluminum',
        '65%', '75%', 'TKL / Tenkeyless / 80%'
      ]));
    });
  });
});
