import { Test, TestingModule } from '@nestjs/testing';
import { CasesService } from './cases.service';
import { PrismaService } from '../prisma/prisma.service';
import { DeepMockProxy, mockDeep } from 'jest-mock-extended';

describe('CasesService', () => {
  let service: CasesService;
  let prisma: DeepMockProxy<PrismaService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CasesService,
        {
          provide: PrismaService,
          useValue: mockDeep<PrismaService>(),
        },
      ],
    }).compile();

    service = module.get<CasesService>(CasesService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should search and return cases using raw SQL', async () => {
      const mockCases = [
        {
          id: 1,
          name: 'Test Case',
          brand: 'Test-Make',
        },
      ];
      prisma.$queryRaw.mockResolvedValue(mockCases);

      const result = await service.findAll({ search: 'Test' });
      expect(result).toEqual(mockCases);
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });

    it('should handle limit parameter', async () => {
      prisma.$queryRaw.mockResolvedValue([]);
      await service.findAll({ search: 'Tofu', limit: 3 });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });

    it('should trim search parameter', async () => {
      prisma.$queryRaw.mockResolvedValue([]);
      await service.findAll({ search: '  Tofu  ' });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });
  });

  describe('findByName', () => {
    it('should find case by exact name (case insensitive)', async () => {
      const mockCase = { 
        id: 1, 
        name: 'Tofu60', 
        brand: 'KBDfans',
        tags: ['60%', 'Gasket Mount', 'Aluminum', 'Anodized'],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.case.findFirst.mockResolvedValue(mockCase);

      const result = await service.findByName('tofu60');
      expect(result).toBe(1);
      expect(prisma.case.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'tofu60', mode: 'insensitive' }
        }
      });
    });

    it('should return null when case not found', async () => {
      prisma.case.findFirst.mockResolvedValue(null);

      const result = await service.findByName('NonExistent');
      expect(result).toBeNull();
    });

    it('should return null for empty name', async () => {
      const result = await service.findByName('');
      expect(result).toBeNull();
      expect(prisma.case.findFirst).not.toHaveBeenCalled();
    });

    it('should trim whitespace from name', async () => {
      const mockCase = { 
        id: 1, 
        name: 'Tofu60', 
        brand: 'KBDfans',
        tags: ['60%', 'Gasket Mount', 'Aluminum', 'Anodized'],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.case.findFirst.mockResolvedValue(mockCase);

      const result = await service.findByName('  Tofu60  ');
      expect(result).toBe(1);
      expect(prisma.case.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'Tofu60', mode: 'insensitive' }
        }
      });
    });
  });

  describe('getTags', () => {
    it('should return tags from case tags array', async () => {
      const mockCases = [
        {
          id: 1,
          name: 'Case 1',
          brand: 'Test Brand',
          tags: ['65%', 'Gasket Mount', 'Aluminum', 'Anodized'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Case 2',
          brand: 'Test Brand',
          tags: ['60%', 'Tray Mount', 'Polycarbonate'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.case.findMany.mockResolvedValue(mockCases);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        '65%', 'Gasket Mount', 'Aluminum', 'Anodized',
        '60%', 'Tray Mount', 'Polycarbonate'
      ]));
      expect(prisma.case.findMany).toHaveBeenCalledWith({
        where: { id: { in: [1, 2] } },
        select: { tags: true }
      });
    });

    it('should handle empty case IDs array', async () => {
      prisma.case.findMany.mockResolvedValue([]);

      const result = await service.getTags([]);

      expect(result).toEqual([]);
      expect(prisma.case.findMany).toHaveBeenCalledWith({
        where: { id: { in: [] } },
        select: { tags: true }
      });
    });

    it('should remove duplicate tags', async () => {
      const mockCases = [
        {
          id: 1,
          name: 'Case 1',
          brand: 'Test Brand',
          tags: ['60%', 'Gasket Mount', 'Aluminum', 'Anodized'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Case 2',
          brand: 'Test Brand',
          tags: ['60%', 'Gasket Mount', 'Aluminum', 'E-Coated'], // Some duplicates
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.case.findMany.mockResolvedValue(mockCases);

      const result = await service.getTags([1, 2]);

      // Should not contain duplicates
      expect(result).toEqual(expect.arrayContaining([
        '60%', 'Gasket Mount', 'Aluminum', 'Anodized', 'E-Coated'
      ]));
      expect(result.length).toBe(5); // Should have exactly 5 unique tags
    });

    it('should handle cases with empty tags arrays', async () => {
      const mockCases = [
        {
          id: 1,
          name: 'Case 1',
          brand: 'Test Brand',
          tags: ['65%', 'Anodized'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Case 2',
          brand: 'Test Brand',
          tags: [], // Empty tags array
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.case.findMany.mockResolvedValue(mockCases);

      const result = await service.getTags([1, 2]);

      // Should only include tags from non-empty arrays
      expect(result).toEqual(expect.arrayContaining(['65%', 'Anodized']));
      expect(result.length).toBe(2);
    });

    it('should handle cases not found', async () => {
      prisma.case.findMany.mockResolvedValue([]);

      const result = await service.getTags([999, 1000]);

      expect(result).toEqual([]);
    });

    it('should handle single case ID', async () => {
      const mockCases = [
        {
          id: 1,
          name: 'Case 1',
          brand: 'Test Brand',
          tags: ['75%', 'Top Mount', 'Brass', 'Cerakoted'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.case.findMany.mockResolvedValue(mockCases);

      const result = await service.getTags([1]);

      expect(result).toEqual(expect.arrayContaining(['75%', 'Top Mount', 'Brass', 'Cerakoted']));
      expect(result.length).toBe(4);
    });

    it('should handle database errors gracefully', async () => {
      prisma.case.findMany.mockRejectedValue(new Error('Database error'));

      await expect(service.getTags([1])).rejects.toThrow('Database error');
    });
  });
});
