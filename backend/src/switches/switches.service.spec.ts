import { Test, TestingModule } from '@nestjs/testing';
import { SwitchesService } from './switches.service';
import { PrismaService } from '../prisma/prisma.service';
import { DeepMockProxy, mockDeep } from 'jest-mock-extended';

describe('SwitchesService', () => {
  let service: SwitchesService;
  let prisma: DeepMockProxy<PrismaService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SwitchesService,
        {
          provide: PrismaService,
          useValue: mockDeep<PrismaService>(),
        },
      ],
    }).compile();

    service = module.get<SwitchesService>(SwitchesService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should search and return switches using raw SQL', async () => {
      const mockSwitches = [
        {
          id: 1,
          name: 'Test Switch',
          brand: 'Test-Make',
        },
      ];
      prisma.$queryRaw.mockResolvedValue(mockSwitches);

      const result = await service.findAll({ search: 'Test' });
      expect(result).toEqual(mockSwitches);
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });

    it('should handle limit parameter', async () => {
      prisma.$queryRaw.mockResolvedValue([]);
      await service.findAll({ search: 'Gateron', limit: 3 });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });

    it('should trim search parameter', async () => {
      prisma.$queryRaw.mockResolvedValue([]);
      await service.findAll({ search: '  Gateron  ' });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });
  });

  describe('findByName', () => {
    it('should find switch by exact name (case insensitive)', async () => {
      const mockSwitch = { 
        id: 1, 
        name: 'Gateron Red', 
        brand: 'Gateron',
        tags: ['Linear', 'Stock'],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.switches.findFirst.mockResolvedValue(mockSwitch);

      const result = await service.findByName('gateron red');
      expect(result).toBe(1);
      expect(prisma.switches.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'gateron red', mode: 'insensitive' }
        }
      });
    });

    it('should return null when switch not found', async () => {
      prisma.switches.findFirst.mockResolvedValue(null);

      const result = await service.findByName('NonExistent');
      expect(result).toBeNull();
    });

    it('should return null for empty name', async () => {
      const result = await service.findByName('');
      expect(result).toBeNull();
      expect(prisma.switches.findFirst).not.toHaveBeenCalled();
    });

    it('should trim whitespace from name', async () => {
      const mockSwitch = { 
        id: 1, 
        name: 'Gateron Red', 
        brand: 'Gateron',
        tags: ['Linear', 'Stock'],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.switches.findFirst.mockResolvedValue(mockSwitch);

      const result = await service.findByName('  Gateron Red  ');
      expect(result).toBe(1);
      expect(prisma.switches.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'Gateron Red', mode: 'insensitive' }
        }
      });
    });
  });

  describe('getTags', () => {
    it('should return tags from switch tags array', async () => {
      const mockSwitches = [
        {
          id: 1,
          name: 'Switch 1',
          brand: 'Test Brand',
          tags: ['Linear', 'Stock'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Switch 2',
          brand: 'Test Brand',
          tags: ['Tactile', 'Lubed', 'Filmed'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.switches.findMany.mockResolvedValue(mockSwitches);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        'Linear', 'Stock', 'Tactile', 'Lubed', 'Filmed'
      ]));
      expect(prisma.switches.findMany).toHaveBeenCalledWith({
        where: { id: { in: [1, 2] } },
        select: { tags: true }
      });
    });

    it('should remove duplicate tags', async () => {
      const mockSwitches = [
        {
          id: 1,
          name: 'Switch 1',
          brand: 'Test Brand',
          tags: ['Linear', 'Stock', 'Silent'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Switch 2',
          brand: 'Test Brand',
          tags: ['Linear', 'Lubed', 'Silent'], // Some duplicates
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.switches.findMany.mockResolvedValue(mockSwitches);

      const result = await service.getTags([1, 2]);

      // Should only have unique tags
      expect(result).toEqual(expect.arrayContaining([
        'Linear', 'Stock', 'Silent', 'Lubed'
      ]));
      expect(result.length).toBe(4); // Should have exactly 4 unique tags
    });

    it('should handle switches with empty tags arrays', async () => {
      const mockSwitches = [
        {
          id: 1,
          name: 'Switch 1',
          brand: 'Test Brand',
          tags: ['Tactile', 'Filmed'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Switch 2',
          brand: 'Test Brand',
          tags: [], // Empty tags array
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.switches.findMany.mockResolvedValue(mockSwitches);

      const result = await service.getTags([1, 2]);

      // Should only include tags from non-empty arrays
      expect(result).toEqual(expect.arrayContaining(['Tactile', 'Filmed']));
      expect(result.length).toBe(2);
    });

    it('should handle empty switch IDs array', async () => {
      prisma.switches.findMany.mockResolvedValue([]);

      const result = await service.getTags([]);

      expect(result).toEqual([]);
      expect(prisma.switches.findMany).toHaveBeenCalledWith({
        where: { id: { in: [] } },
        select: { tags: true }
      });
    });

    it('should handle switches not found', async () => {
      prisma.switches.findMany.mockResolvedValue([]);

      const result = await service.getTags([999, 1000]);

      expect(result).toEqual([]);
    });

    it('should handle single switch ID', async () => {
      const mockSwitches = [
        {
          id: 1,
          name: 'Switch 1',
          brand: 'Test Brand',
          tags: ['Clicky', 'Stock', 'Spring Swapped'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.switches.findMany.mockResolvedValue(mockSwitches);

      const result = await service.getTags([1]);

      expect(result).toEqual(expect.arrayContaining(['Clicky', 'Stock', 'Spring Swapped']));
      expect(result.length).toBe(3);
    });

    it('should handle database errors gracefully', async () => {
      prisma.switches.findMany.mockRejectedValue(new Error('Database error'));

      await expect(service.getTags([1])).rejects.toThrow('Database error');
    });

    it('should handle various switch types and modifications', async () => {
      const mockSwitches = [
        {
          id: 1,
          name: 'Switch 1',
          brand: 'Test Brand',
          tags: ['Linear', 'Stock'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'Switch 2',
          brand: 'Test Brand',
          tags: ['Tactile', 'Lubed', 'Filmed'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 3,
          name: 'Switch 3',
          brand: 'Test Brand',
          tags: ['Clicky', 'Spring Swapped'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 4,
          name: 'Switch 4',
          brand: 'Test Brand',
          tags: ['Silent', 'Frankenswitch', 'Lubed'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.switches.findMany.mockResolvedValue(mockSwitches);

      const result = await service.getTags([1, 2, 3, 4]);

      expect(result).toEqual(expect.arrayContaining([
        'Linear', 'Tactile', 'Clicky', 'Silent',
        'Stock', 'Lubed', 'Filmed', 'Spring Swapped', 'Frankenswitch'
      ]));
    });
  });
});
