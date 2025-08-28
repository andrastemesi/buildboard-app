import { Test, TestingModule } from '@nestjs/testing';
import { PcbsService } from './pcbs.service';
import { PrismaService } from '../prisma/prisma.service';
import { DeepMockProxy, mockDeep } from 'jest-mock-extended';

describe('PcbsService', () => {
  let service: PcbsService;
  let prisma: DeepMockProxy<PrismaService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PcbsService,
        {
          provide: PrismaService,
          useValue: mockDeep<PrismaService>(),
        },
      ],
    }).compile();

    service = module.get<PcbsService>(PcbsService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should search and return pcbs using raw SQL', async () => {
      const mockPcbs = [
        {
          id: 1,
          name: 'Test PCB',
          brand: 'Test-Make',
        },
      ];
      prisma.$queryRaw.mockResolvedValue(mockPcbs);

      const result = await service.findAll({ search: 'Test' });
      expect(result).toEqual(mockPcbs);
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });

    it('should handle limit parameter', async () => {
      prisma.$queryRaw.mockResolvedValue([]);
      await service.findAll({ search: 'DZ60', limit: 3 });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });

    it('should trim search parameter', async () => {
      prisma.$queryRaw.mockResolvedValue([]);
      await service.findAll({ search: '  DZ60  ' });
      expect(prisma.$queryRaw).toHaveBeenCalled();
    });
  });

  describe('findByName', () => {
    it('should find pcb by exact name (case insensitive)', async () => {
      const mockPcb = { 
        id: 1, 
        name: 'DZ60RGB V2', 
        brand: 'KBDfans',
        tags: ['60%', 'ANSI Layout', 'Hotswap', 'QMK/VIA Compatible', 'Per-Key RGB'],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.pcb.findFirst.mockResolvedValue(mockPcb);

      const result = await service.findByName('dz60rgb v2');
      expect(result).toBe(1);
      expect(prisma.pcb.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'dz60rgb v2', mode: 'insensitive' }
        }
      });
    });

    it('should return null when pcb not found', async () => {
      prisma.pcb.findFirst.mockResolvedValue(null);

      const result = await service.findByName('NonExistent');
      expect(result).toBeNull();
    });

    it('should return null for empty name', async () => {
      const result = await service.findByName('');
      expect(result).toBeNull();
      expect(prisma.pcb.findFirst).not.toHaveBeenCalled();
    });

    it('should trim whitespace from name', async () => {
      const mockPcb = { 
        id: 1, 
        name: 'DZ60RGB V2', 
        brand: 'KBDfans',
        tags: ['60%', 'ANSI Layout', 'Hotswap', 'QMK/VIA Compatible', 'Per-Key RGB'],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      prisma.pcb.findFirst.mockResolvedValue(mockPcb);

      const result = await service.findByName('  DZ60RGB V2  ');
      expect(result).toBe(1);
      expect(prisma.pcb.findFirst).toHaveBeenCalledWith({
        where: {
          name: { equals: 'DZ60RGB V2', mode: 'insensitive' }
        }
      });
    });
  });

  describe('getTags', () => {
    it('should return tags from pcb tags array', async () => {
      const mockPcbs = [
        {
          id: 1,
          name: 'PCB 1',
          brand: 'Test Brand',
          tags: ['60%', 'ANSI Layout', 'QMK/VIA Compatible', 'Hotswap', 'Per-Key RGB'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'PCB 2',
          brand: 'Test Brand',
          tags: ['65%', 'ISO Layout', 'Bluetooth / Wireless', 'Soldered', 'Flex Cuts'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.pcb.findMany.mockResolvedValue(mockPcbs);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        '60%', 'ANSI Layout', 'QMK/VIA Compatible', 'Hotswap', 'Per-Key RGB',
        '65%', 'ISO Layout', 'Bluetooth / Wireless', 'Soldered', 'Flex Cuts'
      ]));
      expect(prisma.pcb.findMany).toHaveBeenCalledWith({
        where: { id: { in: [1, 2] } },
        select: { tags: true }
      });
    });

    it('should remove duplicate tags', async () => {
      const mockPcbs = [
        {
          id: 1,
          name: 'PCB 1',
          brand: 'Test Brand',
          tags: ['60%', 'ANSI Layout', 'QMK/VIA Compatible', 'Hotswap'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'PCB 2',
          brand: 'Test Brand',
          tags: ['60%', 'ANSI Layout', 'QMK/VIA Compatible', 'Soldered'], // Some duplicates
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.pcb.findMany.mockResolvedValue(mockPcbs);

      const result = await service.getTags([1, 2]);

      // Should only have unique tags
      expect(result).toEqual(expect.arrayContaining([
        '60%', 'ANSI Layout', 'QMK/VIA Compatible', 'Hotswap', 'Soldered'
      ]));
      expect(result.length).toBe(5); // Should have exactly 5 unique tags
    });

    it('should handle pcbs with empty tags arrays', async () => {
      const mockPcbs = [
        {
          id: 1,
          name: 'PCB 1',
          brand: 'Test Brand',
          tags: ['60%', 'Hotswap'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'PCB 2',
          brand: 'Test Brand',
          tags: [], // Empty tags array
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.pcb.findMany.mockResolvedValue(mockPcbs);

      const result = await service.getTags([1, 2]);

      // Should only include tags from non-empty arrays
      expect(result).toEqual(expect.arrayContaining(['60%', 'Hotswap']));
      expect(result.length).toBe(2);
    });

    it('should handle empty pcb IDs array', async () => {
      prisma.pcb.findMany.mockResolvedValue([]);

      const result = await service.getTags([]);

      expect(result).toEqual([]);
      expect(prisma.pcb.findMany).toHaveBeenCalledWith({
        where: { id: { in: [] } },
        select: { tags: true }
      });
    });

    it('should handle pcbs not found', async () => {
      prisma.pcb.findMany.mockResolvedValue([]);

      const result = await service.getTags([999, 1000]);

      expect(result).toEqual([]);
    });

    it('should handle single pcb ID', async () => {
      const mockPcbs = [
        {
          id: 1,
          name: 'PCB 1',
          brand: 'Test Brand',
          tags: ['75%', 'HHKB Layout', 'QMK/VIA Compatible', 'Soldered', 'Bluetooth / Wireless', 'Per-Key RGB', 'Flex Cuts'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.pcb.findMany.mockResolvedValue(mockPcbs);

      const result = await service.getTags([1]);

      expect(result).toEqual(expect.arrayContaining([
        '75%', 'HHKB Layout', 'QMK/VIA Compatible', 'Soldered', 'Bluetooth / Wireless', 'Per-Key RGB', 'Flex Cuts'
      ]));
      expect(result.length).toBe(7);
    });

    it('should handle database errors gracefully', async () => {
      prisma.pcb.findMany.mockRejectedValue(new Error('Database error'));

      await expect(service.getTags([1])).rejects.toThrow('Database error');
    });

    it('should handle various PCB feature combinations', async () => {
      const mockPcbs = [
        {
          id: 1,
          name: 'PCB 1',
          brand: 'Test Brand',
          tags: ['60%', 'ANSI Layout', 'Hotswap', 'QMK/VIA Compatible'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 2,
          name: 'PCB 2',
          brand: 'Test Brand',
          tags: ['65%', 'ISO Layout', 'Soldered', 'Bluetooth / Wireless', 'Per-Key RGB'],
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: 3,
          name: 'PCB 3',
          brand: 'Test Brand',
          tags: ['75%', 'HHKB Layout', 'Hotswap', 'Flex Cuts', 'Split Spacebar'],
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      prisma.pcb.findMany.mockResolvedValue(mockPcbs);

      const result = await service.getTags([1, 2, 3]);

      expect(result).toEqual(expect.arrayContaining([
        '60%', '65%', '75%',
        'ANSI Layout', 'ISO Layout', 'HHKB Layout',
        'Hotswap', 'Soldered', 'QMK/VIA Compatible', 'Bluetooth / Wireless',
        'Per-Key RGB', 'Flex Cuts', 'Split Spacebar'
      ]));
    });
  });
});
