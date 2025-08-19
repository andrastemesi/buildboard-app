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
        switchType: 'Linear',
        stemType: 'MX',
        mountingType: 'PCB Mount (3-pin)',
        factoryLubed: false,
        ledCompatibility: 'SMD RGB',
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
        switchType: 'Linear',
        stemType: 'MX',
        mountingType: 'PCB Mount (3-pin)',
        factoryLubed: false,
        ledCompatibility: 'SMD RGB',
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
    it('should return tags from switch properties', async () => {
      const mockSwitches = [
        {
          id: 1,
          name: 'Linear Switch',
          brand: 'Test Brand',
          switchType: 'linear',
          stemType: 'MX',
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: true,
          ledCompatibility: 'RGB',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Tactile Switch',
          brand: 'Test Brand',
          switchType: 'tactile',
          stemType: 'MX',
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: false,
          ledCompatibility: 'SMD',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.switches.findMany.mockResolvedValue(mockSwitches);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        'linear', 'MX', 'Lubed', 'RGB Compatible',
        'tactile', 'Stock'
      ]));
      expect(prisma.switches.findMany).toHaveBeenCalledWith({
        where: { id: { in: [1, 2] } },
        select: { switchType: true, stemType: true, factoryLubed: true, ledCompatibility: true }
      });
    });

    it('should handle factory lubed switches correctly', async () => {
      const mockSwitches = [
        {
          id: 1,
          name: 'Linear Switch',
          brand: 'Test Brand',
          switchType: 'linear',
          stemType: 'MX',
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: true,
          ledCompatibility: 'None',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Tactile Switch',
          brand: 'Test Brand',
          switchType: 'tactile',
          stemType: 'MX',
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: false,
          ledCompatibility: 'None',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.switches.findMany.mockResolvedValue(mockSwitches);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        'linear', 'MX', 'Lubed',
        'tactile', 'Stock'
      ]));
      // Should not include RGB Compatible when ledCompatibility is None
      expect(result).not.toContain('RGB Compatible');
    });

    it('should handle LED compatibility correctly', async () => {
      const mockSwitches = [
        {
          id: 1,
          name: 'Linear Switch',
          brand: 'Test Brand',
          switchType: 'linear',
          stemType: 'MX',
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: false,
          ledCompatibility: 'RGB',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Tactile Switch',
          brand: 'Test Brand',
          switchType: 'tactile',
          stemType: 'MX',
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: false,
          ledCompatibility: 'SMD',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 3,
          name: 'Clicky Switch',
          brand: 'Test Brand',
          switchType: 'clicky',
          stemType: 'MX',
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: false,
          ledCompatibility: 'None',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.switches.findMany.mockResolvedValue(mockSwitches);

      const result = await service.getTags([1, 2, 3]);

      // RGB and SMD should both map to 'RGB Compatible'
      expect(result.filter(tag => tag === 'RGB Compatible').length).toBe(1);
      // None should not be included
      expect(result).not.toContain('None');
    });

    it('should remove duplicate tags', async () => {
      const mockSwitches = [
        {
          id: 1,
          name: 'Linear Switch 1',
          brand: 'Test Brand',
          switchType: 'linear', // Duplicate
          stemType: 'MX', // Duplicate
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: true,
          ledCompatibility: 'RGB',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Linear Switch 2',
          brand: 'Test Brand',
          switchType: 'linear', // Duplicate
          stemType: 'MX', // Duplicate
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: true, // Will create 'Lubed' tag again
          ledCompatibility: 'SMD', // Will create 'RGB Compatible' tag again
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.switches.findMany.mockResolvedValue(mockSwitches);

      const result = await service.getTags([1, 2]);

      // Should only have unique tags
      expect(result).toEqual(expect.arrayContaining(['linear', 'MX', 'Lubed', 'RGB Compatible']));
      expect(result.length).toBe(4); // Should have exactly 4 unique tags
    });

    it('should handle null/undefined properties', async () => {
      const mockSwitches = [
        {
          id: 1,
          name: 'Test Switch 1',
          brand: 'Test Brand',
          switchType: 'linear',
          stemType: null,
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: true,
          ledCompatibility: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Test Switch 2',
          brand: 'Test Brand',
          switchType: null,
          stemType: 'MX',
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: false,
          ledCompatibility: 'RGB',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.switches.findMany.mockResolvedValue(mockSwitches);

      const result = await service.getTags([1, 2]);

      // Should only include non-null/undefined values
      expect(result).toEqual(expect.arrayContaining(['linear', 'Lubed', 'MX', 'Stock', 'RGB Compatible']));
      expect(result.length).toBe(5);
    });

    it('should handle empty switch IDs array', async () => {
      prisma.switches.findMany.mockResolvedValue([]);

      const result = await service.getTags([]);

      expect(result).toEqual([]);
      expect(prisma.switches.findMany).toHaveBeenCalledWith({
        where: { id: { in: [] } },
        select: { switchType: true, stemType: true, factoryLubed: true, ledCompatibility: true }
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
          name: 'Clicky Switch',
          brand: 'Test Brand',
          switchType: 'clicky',
          stemType: 'Cherry',
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: false,
          ledCompatibility: 'RGB',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.switches.findMany.mockResolvedValue(mockSwitches);

      const result = await service.getTags([1]);

      expect(result).toEqual(expect.arrayContaining(['clicky', 'Cherry', 'Stock', 'RGB Compatible']));
      expect(result.length).toBe(4);
    });

    it('should handle database errors gracefully', async () => {
      prisma.switches.findMany.mockRejectedValue(new Error('Database error'));

      await expect(service.getTags([1])).rejects.toThrow('Database error');
    });

    it('should handle different LED compatibility values correctly', async () => {
      const mockSwitches = [
        {
          id: 1,
          name: 'Linear Switch RGB',
          brand: 'Test Brand',
          switchType: 'linear',
          stemType: 'MX',
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: false,
          ledCompatibility: 'RGB',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Linear Switch SMD',
          brand: 'Test Brand',
          switchType: 'linear',
          stemType: 'MX',
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: false,
          ledCompatibility: 'SMD',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 3,
          name: 'Linear Switch Through-hole',
          brand: 'Test Brand',
          switchType: 'linear',
          stemType: 'MX',
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: false,
          ledCompatibility: 'Through-hole',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 4,
          name: 'Linear Switch None',
          brand: 'Test Brand',
          switchType: 'linear',
          stemType: 'MX',
          mountingType: 'PCB Mount (3-pin)',
          factoryLubed: false,
          ledCompatibility: 'None',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.switches.findMany.mockResolvedValue(mockSwitches);

      const result = await service.getTags([1, 2, 3, 4]);

      // Only non-'None' values should add RGB Compatible tag
      const rgbCompatibleCount = result.filter(tag => tag === 'RGB Compatible').length;
      expect(rgbCompatibleCount).toBe(1); // Should only appear once despite multiple compatible switches
      expect(result).not.toContain('None');
    });
  });
});
