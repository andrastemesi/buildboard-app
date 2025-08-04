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
    it('should return an array of pcbs', async () => {
      const mockPcbs = [
        {
          id: 1,
          name: 'Test PCB',
          manufacturer: 'Test-Make',
          size: '60%',
          hotswap: true,
          builds: [],
        },
      ];
      prisma.pcb.findMany.mockResolvedValue(mockPcbs);

      const result = await service.findAll({});
      expect(result).toEqual(mockPcbs);
      expect(prisma.pcb.findMany).toHaveBeenCalledWith({
        skip: undefined,
        take: undefined,
        where: {
          name: {
            startsWith: undefined,
            mode: 'insensitive',
          },
        },
      });
    });

    it('should handle pagination parameters', async () => {
      prisma.pcb.findMany.mockResolvedValue([]);
      await service.findAll({ skip: 10, limit: 20 });
      expect(prisma.pcb.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          skip: 10,
          take: 20,
        }),
      );
    });

    it('should handle search parameter', async () => {
      prisma.pcb.findMany.mockResolvedValue([]);
      await service.findAll({ search: 'Tofu' });
      expect(prisma.pcb.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            name: {
              startsWith: 'Tofu',
              mode: 'insensitive',
            },
          },
        }),
      );
    });
  });
});
