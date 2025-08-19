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
        layoutSize: '60%',
        layoutStandard: 'ANSI',
        layoutSupport: '[]',
        switchPins: '3-pin',
        encoderSupport: false,
        firmware: 'QMK',
        hotswap: true,
        wirelessSupport: false,
        rgbSupport: true,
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
        layoutSize: '60%',
        layoutStandard: 'ANSI',
        layoutSupport: '[]',
        switchPins: '3-pin',
        encoderSupport: false,
        firmware: 'QMK',
        hotswap: true,
        wirelessSupport: false,
        rgbSupport: true,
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
    it('should return tags from pcb properties', async () => {
      const mockPcbs = [
        {
          id: 1,
          name: 'PCB 1',
          brand: 'Test Brand',
          layoutSize: '60%',
          layoutStandard: 'ANSI',
          layoutSupport: '["ANSI"]',
          switchPins: '3-pin',
          firmware: 'QMK',
          hotswap: true,
          wirelessSupport: false,
          rgbSupport: true,
          encoderSupport: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'PCB 2',
          brand: 'Test Brand',
          layoutSize: '65%',
          layoutStandard: 'ISO',
          layoutSupport: '["ISO"]',
          switchPins: '5-pin',
          firmware: 'VIA',
          hotswap: false,
          wirelessSupport: true,
          rgbSupport: false,
          encoderSupport: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.pcb.findMany.mockResolvedValue(mockPcbs);

      const result = await service.getTags([1, 2]);

      expect(result).toEqual(expect.arrayContaining([
        '60%', 'ANSI Layout', 'QMK Compatible', 'Hotswap', 'Per-Key RGB',
        '65%', 'ISO Layout', 'VIA Compatible', 'Soldered', 'Bluetooth / Wireless', 'Rotary Knob / Encoder'
      ]));
      expect(prisma.pcb.findMany).toHaveBeenCalledWith({
        where: { id: { in: [1, 2] } },
        select: { 
          layoutSize: true, 
          layoutStandard: true, 
          firmware: true, 
          hotswap: true, 
          wirelessSupport: true, 
          rgbSupport: true,
          encoderSupport: true 
        }
      });
    });

    it('should handle hotswap vs soldered correctly', async () => {
      const mockPcbs = [
        {
          id: 1,
          name: 'PCB 1',
          brand: 'Test Brand',
          layoutSize: '60%',
          layoutStandard: 'ANSI',
          layoutSupport: '["ANSI"]',
          switchPins: '3-pin',
          firmware: 'QMK',
          hotswap: true,
          wirelessSupport: false,
          rgbSupport: false,
          encoderSupport: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'PCB 2',
          brand: 'Test Brand',
          layoutSize: '60%',
          layoutStandard: 'ANSI',
          layoutSupport: '["ANSI"]',
          switchPins: '3-pin',
          firmware: 'QMK',
          hotswap: false,
          wirelessSupport: false,
          rgbSupport: false,
          encoderSupport: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.pcb.findMany.mockResolvedValue(mockPcbs);

      const result = await service.getTags([1, 2]);

      expect(result).toContain('Hotswap');
      expect(result).toContain('Soldered');
    });

    it('should handle feature flags correctly', async () => {
      const mockPcbs = [
        {
          id: 1,
          name: 'PCB 1',
          brand: 'Test Brand',
          layoutSize: '60%',
          layoutStandard: 'ANSI',
          layoutSupport: '["ANSI"]',
          switchPins: '3-pin',
          firmware: 'QMK',
          hotswap: true,
          wirelessSupport: true,
          rgbSupport: true,
          encoderSupport: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.pcb.findMany.mockResolvedValue(mockPcbs);

      const result = await service.getTags([1]);

      expect(result).toContain('Bluetooth / Wireless');
      expect(result).toContain('Per-Key RGB');
      expect(result).toContain('Rotary Knob / Encoder');
    });

    it('should remove duplicate tags', async () => {
      const mockPcbs = [
        {
          id: 1,
          name: 'PCB 1',
          brand: 'Test Brand',
          layoutSize: '60%', // Duplicate
          layoutStandard: 'ANSI', // Duplicate
          layoutSupport: '["ANSI"]',
          switchPins: '3-pin',
          firmware: 'QMK', // Duplicate
          hotswap: true,
          wirelessSupport: false,
          rgbSupport: true,
          encoderSupport: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'PCB 2',
          brand: 'Test Brand',
          layoutSize: '60%', // Duplicate
          layoutStandard: 'ANSI', // Duplicate
          layoutSupport: '["ANSI"]',
          switchPins: '3-pin',
          firmware: 'QMK', // Duplicate
          hotswap: true, // Will create 'Hotswap' tag again
          wirelessSupport: false,
          rgbSupport: false,
          encoderSupport: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.pcb.findMany.mockResolvedValue(mockPcbs);

      const result = await service.getTags([1, 2]);

      // Should only have unique tags
      expect(result).toEqual(expect.arrayContaining([
        '60%', 'ANSI Layout', 'QMK Compatible', 'Hotswap', 'Per-Key RGB'
      ]));
      expect(result.length).toBe(5); // Should have exactly 5 unique tags
    });

    it('should handle null/undefined properties', async () => {
      const mockPcbs = [
        {
          id: 1,
          name: 'PCB 1',
          brand: 'Test Brand',
          layoutSize: '60%',
          layoutStandard: null,
          layoutSupport: '[]',
          switchPins: '3-pin',
          firmware: null,
          hotswap: true,
          wirelessSupport: false,
          rgbSupport: false,
          encoderSupport: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'PCB 2',
          brand: 'Test Brand',
          layoutSize: null,
          layoutStandard: 'ISO',
          layoutSupport: '[]',
          switchPins: '5-pin',
          firmware: 'VIA',
          hotswap: false,
          wirelessSupport: true,
          rgbSupport: false,
          encoderSupport: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.pcb.findMany.mockResolvedValue(mockPcbs);

      const result = await service.getTags([1, 2]);

      // Should only include non-null/undefined values
      expect(result).toEqual(expect.arrayContaining([
        '60%', 'Hotswap', 'ISO Layout', 'VIA Compatible', 'Soldered', 'Bluetooth / Wireless'
      ]));
      expect(result.length).toBe(6);
    });

    it('should handle empty pcb IDs array', async () => {
      prisma.pcb.findMany.mockResolvedValue([]);

      const result = await service.getTags([]);

      expect(result).toEqual([]);
      expect(prisma.pcb.findMany).toHaveBeenCalledWith({
        where: { id: { in: [] } },
        select: { 
          layoutSize: true, 
          layoutStandard: true, 
          firmware: true, 
          hotswap: true, 
          wirelessSupport: true, 
          rgbSupport: true,
          encoderSupport: true 
        }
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
          layoutSize: '75%',
          layoutStandard: 'JIS',
          layoutSupport: '[]',
          switchPins: 'Both',
          firmware: 'ZMK',
          hotswap: false,
          wirelessSupport: true,
          rgbSupport: true,
          encoderSupport: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];

      prisma.pcb.findMany.mockResolvedValue(mockPcbs);

      const result = await service.getTags([1]);

      expect(result).toEqual(expect.arrayContaining([
        '75%', 'JIS Layout', 'ZMK Compatible', 'Soldered', 'Bluetooth / Wireless', 'Per-Key RGB', 'Rotary Knob / Encoder'
      ]));
      expect(result.length).toBe(7);
    });

    it('should handle database errors gracefully', async () => {
      prisma.pcb.findMany.mockRejectedValue(new Error('Database error'));

      await expect(service.getTags([1])).rejects.toThrow('Database error');
    });
  });
});
